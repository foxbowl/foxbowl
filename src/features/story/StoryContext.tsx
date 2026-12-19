import { createContext, useContext } from 'react'
import type { SceneId } from './config'

export interface StoryContextValue {
  scenes: SceneId[]
  /** prefers-reduced-motion: render static, stacked sections */
  reduced: boolean
}

export const StoryContext = createContext<StoryContextValue | null>(null)

export function useStory() {
  const ctx = useContext(StoryContext)
  if (!ctx) throw new Error('Story scenes must be rendered inside <PondToBowl>')
  return ctx
}
