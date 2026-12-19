/**
 * Draws one frame of a pre-extracted image sequence onto a canvas (cover fit).
 *
 * - Loads every frame up front, coarse-to-fine (0, last, then every 32nd, 16th, …), so a fast
 *   scrub always has a nearby frame.
 * - Never flickers: if the requested frame is not decoded yet, the nearest decoded frame is drawn,
 *   and the canvas is redrawn once a closer one arrives. Nothing ever clears it to blank.
 * - The canvas backing size follows its CSS box (DPR capped at 1.5: the frames are ≤1128px).
 */
export class FramePlayer {
  private canvas: HTMLCanvasElement | null = null
  private ctx: CanvasRenderingContext2D | null = null
  private images: (HTMLImageElement | null)[] = []
  private pendingImages: HTMLImageElement[] = []
  private urls: string[] = []
  private requested = 0
  private drawn = -1
  private resizeObserver: ResizeObserver | null = null
  private generation = 0
  readonly focus: { x: number; y: number }
  private loadedCount = 0
  private settledCount = 0
  private readyResolvers: (() => void)[] = []

  constructor(focus = { x: 0.5, y: 0.5 }) {
    this.focus = focus
  }

  get frameCount() {
    return this.urls.length
  }

  get loaded() {
    return this.loadedCount
  }

  /** dev diagnostics */
  get debug() {
    return { frames: this.urls.length, loaded: this.loadedCount, settled: this.settledCount, waiting: this.readyResolvers.length, drawn: this.drawn, requested: this.requested }
  }

  /** Resolves when every frame has loaded (or failed: a missing frame must not stall the queue). */
  ready(): Promise<void> {
    if (this.urls.length && this.settledCount === this.urls.length) return Promise.resolve()
    return new Promise(r => this.readyResolvers.push(r))
  }

  attach(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(canvas)
    this.resize()
  }

  detach() {
    this.resizeObserver?.disconnect()
    this.resizeObserver = null
    this.canvas = null
    this.ctx = null
  }

  /** Release the frames (the canvas keeps its last picture). load() fetches them again later. */
  unload() {
    if (!this.urls.length) return
    this.generation++
    // stop downloads that have not finished (an empty src cancels the request)
    this.pendingImages.forEach(img => {
      if (!img.complete) img.src = ''
    })
    this.pendingImages = []
    this.urls = []
    this.images = []
    this.loadedCount = 0
    this.settledCount = 0
    this.drawn = -1
    this.readyResolvers.splice(0).forEach(r => r())
  }

  /** Switch frame set (desktop/mobile). Keeps drawing the old frames until new ones decode. */
  load(urls: string[]) {
    if (urls === this.urls) return
    const gen = ++this.generation
    const old = this.images
    const oldUrls = this.urls
    this.urls = urls
    this.images = new Array(urls.length).fill(null)
    this.loadedCount = 0
    this.settledCount = 0
    this.drawn = -1

    // keep showing the previous set's matching frame while the new set loads
    if (old.length && oldUrls.length) {
      const scale = (oldUrls.length - 1) / Math.max(1, urls.length - 1)
      const fallback = old[Math.round(this.requested * scale)]
      if (fallback) this.paint(fallback)
    }

    this.pendingImages = []
    for (const i of loadOrder(urls.length)) {
      const img = new Image()
      this.pendingImages.push(img)
      img.decoding = 'async'
      img.src = urls[i]
      img
        .decode()
        .then(() => {
          if (gen !== this.generation) return
          this.images[i] = img
          this.loadedCount++
          // redraw if this frame is closer to what was asked for than what is on screen
          if (this.drawn === -1 || Math.abs(i - this.requested) < Math.abs(this.drawn - this.requested)) this.render(this.requested)
        })
        .catch(() => {
          /* a missing frame just falls back to its neighbours */
        })
        .finally(() => {
          if (gen !== this.generation) return
          if (++this.settledCount === urls.length) this.readyResolvers.splice(0).forEach(r => r())
        })
    }
  }

  /** Draw frame `index` (rounded, clamped), or the nearest decoded one. */
  render(index: number) {
    this.requested = Math.max(0, Math.round(index))
    const n = this.images.length
    if (!n) return
    const want = Math.min(n - 1, this.requested)
    this.requested = want
    for (let d = 0; d < n; d++) {
      for (const i of d === 0 ? [want] : [want - d, want + d]) {
        const img = i >= 0 && i < n ? this.images[i] : null
        if (img) {
          if (i !== this.drawn) {
            this.drawn = i
            this.paint(img)
          }
          return
        }
      }
    }
  }

  private resize() {
    const c = this.canvas
    if (!c) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const w = Math.round(c.clientWidth * dpr)
    const h = Math.round(c.clientHeight * dpr)
    if (w && h && (c.width !== w || c.height !== h)) {
      c.width = w
      c.height = h
      const img = this.images[this.drawn]
      if (img) this.paint(img)
    }
  }

  private paint(img: HTMLImageElement) {
    const c = this.canvas
    const ctx = this.ctx
    if (!c || !ctx || !c.width || !c.height) return
    // cover fit around the focal point
    const s = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight)
    const w = img.naturalWidth * s
    const h = img.naturalHeight * s
    const x = Math.min(0, Math.max(c.width - w, c.width / 2 - w * this.focus.x))
    const y = Math.min(0, Math.max(c.height - h, c.height / 2 - h * this.focus.y))
    ctx.drawImage(img, x, y, w, h)
  }
}

/**
 * Where a point of the source frame (u,v in 0..1) lands inside a cover-fitted box, as % of the box.
 * Used to aim transform-origins (e.g. zoom into the lotus pod) on any aspect ratio.
 */
export function coverPointPercent(boxW: number, boxH: number, frameAspect: number, focus: { x: number; y: number }, u: number, v: number) {
  const s = Math.max(boxW / frameAspect, boxH) // frame height scaled into the box
  const w = frameAspect * s
  const h = s
  const x = Math.min(0, Math.max(boxW - w, boxW / 2 - w * focus.x))
  const y = Math.min(0, Math.max(boxH - h, boxH / 2 - h * focus.y))
  return { x: ((x + w * u) / boxW) * 100, y: ((y + h * v) / boxH) * 100 }
}

/** 0, last, then halving strides: every frame appears once, coarse first. */
function loadOrder(n: number): number[] {
  const order: number[] = []
  const seen = new Uint8Array(n)
  const push = (i: number) => {
    if (i >= 0 && i < n && !seen[i]) {
      seen[i] = 1
      order.push(i)
    }
  }
  push(0)
  push(n - 1)
  for (let step = 32; step >= 1; step = Math.floor(step / 2)) for (let i = 0; i < n; i += step) push(i)
  return order
}
