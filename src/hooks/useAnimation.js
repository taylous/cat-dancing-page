import { useState, useCallback } from 'react'

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentDance, setCurrentDance] = useState('bounce')

  const danceStyles = ['bounce', 'spin', 'wave', 'groove']

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev)
  }, [])

  const changeDance = useCallback((style) => {
    setCurrentDance(style)
  }, [])

  return { isPlaying, toggle, currentDance, changeDance, danceStyles }
}
