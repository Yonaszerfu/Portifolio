import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import FadeIn from './FadeIn'
import SocialLinks from './SocialLinks'
import { FORMSPREE_ID } from '../data/site'
import type { ContactContent, Language } from '../types/portfolio'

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
  lang: Language
}

export default function Contact({ contact, lang }: ContactProps) {
  const [formValues, setFormValues] = useState<FormValues>({ name: '', email: '', message: '' })
  const [formErrors, setFormErrors] = useState<FormErrors>({})
  const [formState, setFormState] = useState<FormState>({ status: 'idle', message: '' })

  useEffect(() => {
    setFormErrors({})
    setFormState((prev) => (prev.status === 'submitting' ? prev : { status: 'idle', message: '' }))
  }, [lang])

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

  return (
    <section id="contact">
      <FadeIn className="wrap contact-grid">
        <div className="contact-info">
          <h2>{contact.heading}</h2>
          <p>{contact.intro}</p>
          <SocialLinks className="contact-social" showLabels />
        </div>

        <form
          id="contact-form"
          className="contact-form"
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
      </FadeIn>
    </section>
  )
}
