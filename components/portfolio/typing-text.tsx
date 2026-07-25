'use client'

import { useEffect, useState } from 'react'

type TypingTextProps = {
  texts: string[]
  speed?: number
  deleteSpeed?: number
  delay?: number
}

export function TypingText({
  texts,
  speed = 120,
  deleteSpeed = 70,
  delay = 1500,
}: TypingTextProps) {
  const [textIndex, setTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[textIndex]

    let timeout: NodeJS.Timeout

    if (!isDeleting) {
      // Typing
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(
            currentText.substring(0, displayText.length + 1)
          )
        }, speed)
      } else {
        // Wait before deleting
        timeout = setTimeout(() => {
          setIsDeleting(true)
        }, delay)
      }
    } else {
      // Deleting
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(
            currentText.substring(0, displayText.length - 1)
          )
        }, deleteSpeed)
      } else {
        setIsDeleting(false)
        setTextIndex((prev) => (prev + 1) % texts.length)
      }
    }

    return () => clearTimeout(timeout)

  }, [
    displayText,
    isDeleting,
    textIndex,
    texts,
    speed,
    deleteSpeed,
    delay,
  ])

  return (
    <>
      {displayText}
      <span className="ml-1 animate-pulse">|</span>
    </>
  )
}