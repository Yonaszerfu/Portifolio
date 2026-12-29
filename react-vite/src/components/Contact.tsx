import { Fragment, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import SocialLinks from './SocialLinks'
import { FORMSPREE_ID } from '../data/site'
import type { CSSVarStyle, ContactContent } from '../types/portfolio'

interface FormValues {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

interface FormState {
  status: 'idle' | 'submitting' | 'success' | 'error'
  message: string
}

interface ContactProps {
  contact: ContactContent
}

export default function Contact({ contact }: ContactProps) {
  const [formValues, setFormValues] = useState<FormValues>({ name: '', email: '', message: '' })
  const [formErrors, setFormErrors] = useState<FormErrors>({})
  const [formState, setFormState] = useState<FormState>({ status: 'idle', message: '' })
  const [infoVisible, setInfoVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
  const [formVisible, setFormVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
  const sectionRef = useRef<HTMLElement | null>(null)
  const infoRef = useRef<HTMLDivElement | null>(null)
  const formRef = useRef<HTMLFormElement | null>(null)
  const revealedRef = useRef<{ info: boolean; form: boolean }>({
    info: infoVisible,
    form: formVisible,
  })

  useEffect(() => {
    const sectionEl = sectionRef.current
    const infoEl = infoRef.current
    const formEl = formRef.current
    if (!sectionEl) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const phoneQuery = window.matchMedia('(max-width: 860px)')
    let observer: IntersectionObserver | null = null

    const markInfoVisible = () => {
      revealedRef.current.info = true
      setInfoVisible(true)
    }
    const markFormVisible = () => {
      revealedRef.current.form = true
      setFormVisible(true)
    }

    const setup = () => {
      if (observer) {
        observer.disconnect()
        observer = null
      }
      if (
        (revealedRef.current.info && revealedRef.current.form) ||
        motionQuery.matches ||
        !('IntersectionObserver' in window)
      ) {
        markInfoVisible()
        markFormVisible()
        return
      }
      if (phoneQuery.matches) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
                if (entry.target === infoEl) markInfoVisible()
                else if (entry.target === formEl) markFormVisible()
                observer?.unobserve(entry.target)
              }
            })
            if (revealedRef.current.info && revealedRef.current.form) {
              observer?.disconnect()
              observer = null
            }
          },
          { threshold: [0, 0.2] }
        )
        if (infoEl && !revealedRef.current.info) observer.observe(infoEl)
        if (formEl && !revealedRef.current.form) observer.observe(formEl)
      } else {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.2)) {
              markInfoVisible()
              markFormVisible()
              observer?.disconnect()
              observer = null
            }
          },
          { threshold: [0, 0.2] }
        )
        observer.observe(sectionEl)
      }
    }

    setup()
    phoneQuery.addEventListener('change', setup)
    motionQuery.addEventListener('change', setup)

    return () => {
      if (observer) observer.disconnect()
      phoneQuery.removeEventListener('change', setup)
      motionQuery.removeEventListener('change', setup)
    }
  }, [])

  const validate = (values: FormValues): FormErrors => {
    const next: FormErrors = {}
    if (values.name.trim().length < 2) next.name = contact.errName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = contact.errEmail
    if (values.message.trim().length < 10) next.message = contact.errMessage
    return next
  }

  const onFieldChange =
    (field: keyof FormValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value
      setFormValues((prev) => ({ ...prev, [field]: value }))
      if (formErrors[field]) {
        setFormErrors((prev) => ({ ...prev, [field]: '' }))
      }
    }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(formValues)
    setFormErrors(errs)
    if (Object.keys(errs).length > 0) {
      setFormState({ status: 'error', message: contact.errForm })
      return
    }

    setFormState({ status: 'submitting', message: '' })
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          message: formValues.message.trim(),
          _subject: 'New message from Yonas Zerfu Portfolio',
        }),
      })
      if (!res.ok) throw new Error('Submission failed')
      setFormValues({ name: '', email: '', message: '' })
      setFormErrors({})
      setFormState({ status: 'success', message: contact.success })
    } catch {
      setFormState({ status: 'error', message: contact.errSend })
    }
  }

  const headingWords = contact.heading.trim().split(/\s+/).filter(Boolean)

  return (
    <section id="contact" ref={sectionRef}>
      <div className="wrap contact-grid">
        <div
          ref={infoRef}
          className="contact-info"
          data-info-reveal={infoVisible ? 'visible' : 'pending'}
        >
          <h2>
            {headingWords.map((word, idx) => (
              <Fragment key={`${word}-${idx}`}>
                {idx > 0 ? ' ' : null}
                <span className="contact-word-mask">
                  <span className="contact-word" style={{ '--w': idx } as CSSVarStyle}>
                    {word}
                  </span>
                </span>
              </Fragment>
            ))}
          </h2>
          <p>{contact.intro}</p>
          <SocialLinks className="contact-social" showLabels staggered />
        </div>

        <form
          ref={formRef}
          id="contact-form"
          className="contact-form"
          data-form-reveal={formVisible ? 'visible' : 'pending'}
          action={`https://formspree.io/f/${FORMSPREE_ID}`}
          method="POST"
          noValidate
          onSubmit={onSubmit}
        >
          <div className="field">
            <label htmlFor="cf-name">{contact.nameLabel}</label>
            <input
              id="cf-name"
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              placeholder={contact.namePlaceholder}
              value={formValues.name}
              onChange={onFieldChange('name')}
              aria-invalid={Boolean(formErrors.name)}
              aria-describedby="cf-name-error"
            />
            <span className="field-error" id="cf-name-error" aria-live="polite">{formErrors.name || ''}</span>
          </div>

          <div className="field">
            <label htmlFor="cf-email">{contact.emailLabel}</label>
            <input
              id="cf-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={contact.emailPlaceholder}
              value={formValues.email}
              onChange={onFieldChange('email')}
              aria-invalid={Boolean(formErrors.email)}
              aria-describedby="cf-email-error"
            />
            <span className="field-error" id="cf-email-error" aria-live="polite">{formErrors.email || ''}</span>
          </div>

          <div className="field">
            <label htmlFor="cf-message">{contact.messageLabel}</label>
            <textarea
              id="cf-message"
              name="message"
              rows={4}
              required
              minLength={10}
              placeholder={contact.messagePlaceholder}
              value={formValues.message}
              onChange={onFieldChange('message')}
              aria-invalid={Boolean(formErrors.message)}
              aria-describedby="cf-message-error"
            />
            <span className="field-error" id="cf-message-error" aria-live="polite">{formErrors.message || ''}</span>
          </div>

          <button className="btn primary submit-btn" type="submit" disabled={formState.status === 'submitting'}>
            {formState.status === 'submitting' ? contact.sending : <>{contact.submit} <span className="btn-arrow" aria-hidden="true">→</span></>}
          </button>
          {formState.message && (
            <p id="form-status" className="form-status" data-state={formState.status} role="status" aria-live="polite">
              {formState.message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
