import { useEffect, useRef, useState } from 'react'

export interface UseTypewriterOptions {
  active?: boolean
  reducedMotion?: boolean
  typeMs?: number
  deleteMs?: number
  pauseMs?: number
  nextWordMs?: number
}

export interface TypewriterState {
  text: string
  fullWord: string
}

/**
 * Reusable letter-by-letter typewriter hook with typing, pause, deleting, and loop.
 * Cleans up all timers safely under React StrictMode and resets when `words` changes.
 */
export function useTypewriter(
  words: readonly string[],
  {
    active = true,
    reducedMotion = false,
    typeMs = 70,
    deleteMs = 35,
    pauseMs = 1400,
    nextWordMs = 240,
  }: UseTypewriterOptions = {}
): TypewriterState {
  const [wordIndex, setWordIndex] = useState<number>(0)
  const [charCount, setCharCount] = useState<number>(0)
  const [isDeleting, setIsDeleting] = useState<boolean>(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    setWordIndex(0)
    setCharCount(0)
    setIsDeleting(false)
  }, [words])

  const safeIndex = words.length > 0 ? wordIndex % words.length : 0
  const currentWord = words[safeIndex] ?? ''
  const chars = Array.from(currentWord)

  useEffect(() => {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current)
      timerRef.current = undefined
    }

    if (!active || reducedMotion || words.length === 0) {
      return undefined
    }

    const totalChars = Array.from(words[wordIndex % words.length] ?? '').length

    if (!isDeleting && charCount < totalChars) {
      timerRef.current = window.setTimeout(() => {
        setCharCount((prev) => prev + 1)
      }, typeMs)
    } else if (!isDeleting && charCount >= totalChars) {
      timerRef.current = window.setTimeout(() => {
        setIsDeleting(true)
      }, pauseMs)
    } else if (isDeleting && charCount > 0) {
      timerRef.current = window.setTimeout(() => {
        setCharCount((prev) => Math.max(0, prev - 1))
      }, deleteMs)
    } else {
      timerRef.current = window.setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }, nextWordMs)
    }

    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current)
        timerRef.current = undefined
      }
    }
  }, [active, reducedMotion, words, wordIndex, charCount, isDeleting, typeMs, deleteMs, pauseMs, nextWordMs])

  if (reducedMotion || !active) {
    const firstWord = words[0] ?? ''
    return { text: firstWord, fullWord: firstWord }
  }

  return {
    text: chars.slice(0, charCount).join(''),
    fullWord: currentWord,
  }
}
