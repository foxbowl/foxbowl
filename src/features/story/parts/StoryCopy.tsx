import type { ReactNode } from 'react'
import { SceneText } from './SceneText'
import { TextScrim } from './Vignette'

/** Scene copy as real HTML: bottom third, soft dark gradient behind it. */
export function StoryCopy({ title, body, children, as = 'h2' }: { title: string; body?: string; children?: ReactNode; as?: 'h1' | 'h2' }) {
  return (
    <>
      <div data-scrim className="pointer-events-none absolute inset-0">
        <TextScrim />
      </div>
      <div data-copy className="absolute inset-x-0 bottom-[13svh] px-6 text-center md:bottom-[10svh]">
        <div data-title data-reveal>
          <SceneText as={as} text={title} className="mx-auto max-w-4xl text-[clamp(2.1rem,5vw,4.5rem)] leading-[1.05] text-cream-50" />
        </div>
        {body && (
          <p data-body data-reveal className="mx-auto mt-4 max-w-md text-base text-cream-100/85 md:text-lg">
            {body}
          </p>
        )}
        {children}
      </div>
    </>
  )
}
