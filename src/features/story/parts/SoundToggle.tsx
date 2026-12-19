import { AnimatePresence, m } from 'framer-motion'
import { useUi } from '@/store/ui'
import { unlockPopSound } from '../lib/popSound'

/** Fixed bottom-left while the story is on screen. Off by default; turning it on unlocks Web Audio. */
export function SoundToggle({ visible }: { visible: boolean }) {
  const soundOn = useUi(s => s.soundOn)
  const setSoundOn = useUi(s => s.setSoundOn)
  const toggle = () => {
    if (!soundOn) unlockPopSound()
    setSoundOn(!soundOn)
  }
  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={toggle}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Turn story sound off' : 'Turn story sound on'}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-cream-50/80 px-4 py-2.5 text-sm font-medium text-ink shadow-[0_6px_24px_-8px_rgba(31,24,20,0.35)] ring-1 ring-ink/10 backdrop-blur-md transition-colors hover:bg-cream-50 md:bottom-8 md:left-8"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none" />
            {soundOn ? (
              <>
                <path d="M15.5 9a4.2 4.2 0 0 1 0 6" />
                <path d="M18 6.5a7.8 7.8 0 0 1 0 11" />
              </>
            ) : (
              <path d="M16 9.5l5 5m0-5l-5 5" />
            )}
          </svg>
          {soundOn ? 'Sound on' : 'Sound off'}
        </m.button>
      )}
    </AnimatePresence>
  )
}
