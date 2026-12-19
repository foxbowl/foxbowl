import type { RefObject } from 'react'
import { Vignette } from './Vignette'

/**
 * One full-bleed film layer: a scrubbed canvas over its poster photo (shown until the first frame
 * arrives), with the soft edge vignette that keeps hand-offs seamless. Hidden until its scene fades it in.
 */
export function Film({ canvasRef, poster, layer, hidden = true, vignette = 1 }: { canvasRef: RefObject<HTMLCanvasElement | null>; poster?: string; layer: string; hidden?: boolean; vignette?: number }) {
  return (
    <div data-film={layer} data-anim className={`absolute inset-0 ${hidden ? 'opacity-0' : ''}`}>
      {poster && <img src={poster} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      {vignette > 0 && <Vignette strength={vignette} />}
    </div>
  )
}

/** Reduced-motion still: one picture for the scene. */
export function Still({ src, alt, position = '50% 50%' }: { src: string; alt: string; position?: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
}
