'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, MessageSquareHeart, Send } from 'lucide-react'

const FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSc9WTqgK20fsI45YsG-YVNNEMRBiIwnxoxve4grisiH0dE8uA/formResponse'
const ENTRY_FIELD = 'entry.1129104731'
const HIDDEN_IFRAME_NAME = 'google-form-feedback-target'

export function FeedbackBox() {
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const submittingRef = useRef(false)
  const fallbackTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current)
      }
    }
  }, [])

  const finishSubmit = () => {
    if (!submittingRef.current) return
    submittingRef.current = false
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current)
      fallbackTimerRef.current = null
    }
    setMessage('')
    setStatus('sent')
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const cleaned = message.trim()
    if (!cleaned) {
      e.preventDefault()
      return
    }

    submittingRef.current = true
    setStatus('sending')

    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current)
    }
    fallbackTimerRef.current = window.setTimeout(() => {
      finishSubmit()
    }, 1800)
  }

  const normalizedValue = message.replace(/\s*\r?\n\s*/g, ' ').trim()

  return (
    <div className="mt-6">
      <div className="border-glow-frame shadow-lg shadow-foreground/5 transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/12 focus-within:shadow-2xl focus-within:shadow-primary/15">
        <div className="relative overflow-hidden bg-card/95 p-6 md:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full"
          style={{
            background:
              'radial-gradient(circle, color-mix(in oklch, var(--primary) 13%, transparent) 0%, transparent 68%)',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full"
          style={{
            background:
              'radial-gradient(circle, color-mix(in oklch, var(--chart-3) 12%, transparent) 0%, transparent 68%)',
          }}
        />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent-foreground">
              <MessageSquareHeart className="size-3.5 text-primary" />
              Anonymous Note
            </span>
            <span className="animate-pulse-dot size-1.5 rounded-full bg-primary/70" aria-hidden />
          </div>

          <label
            htmlFor="anonymous-feedback"
            className="mt-4 block text-pretty font-serif text-lg font-medium leading-snug text-foreground sm:text-xl"
          >
            Any Constructive Criticisms or Suggestions to me, Thus I can level myself up to a better
            version of me!!!
          </label>

          {/* Hidden iframe receives the Google Form POST so the page never redirects */}
          <iframe
            name={HIDDEN_IFRAME_NAME}
            title="Feedback submission frame"
            className="hidden"
            onLoad={finishSubmit}
          />

          <form
            action={FORM_ACTION}
            method="POST"
            target={HIDDEN_IFRAME_NAME}
            onSubmit={handleSubmit}
            className="mt-5 space-y-3"
          >
            {/* Hidden field mirrors the Google Form short-answer entry ID with newlines normalized */}
            <input type="hidden" name={ENTRY_FIELD} value={normalizedValue} />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <textarea
                id="anonymous-feedback"
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (status === 'sent') setStatus('idle')
                }}
                placeholder="Your Opinions will be anonymous!"
                required
                disabled={status === 'sending'}
                className="min-h-[84px] flex-1 resize-y rounded-2xl border border-border/80 bg-background/80 px-4 py-3 text-sm text-foreground shadow-inner shadow-foreground/5 placeholder:text-muted-foreground/80 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={status === 'sending' || !normalizedValue}
                className="group inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:h-12 sm:w-auto"
              >
                <span>{status === 'sending' ? 'Sending...' : 'Send'}</span>
                <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <p className="text-[11px] text-muted-foreground/85">
                No sign-in required · Sent privately &amp; anonymously
              </p>
              <span className="font-mono text-[11px] text-muted-foreground/75">
                {message.length} chars
              </span>
            </div>

            {status === 'sent' && (
              <p
                role="status"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary"
              >
                <CheckCircle2 className="size-4 shrink-0" />
                Thank you! Your anonymous feedback has been sent.
              </p>
            )}
          </form>
        </div>
        </div>
      </div>
    </div>
  )
}
