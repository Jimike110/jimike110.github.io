import { useState, type FormEvent } from 'react'
import { ArrowLink } from '../components/ui/ArrowLink'
import { person, socials } from '../content/person'
import { resumeHref } from '../i18n/locale'
import { usePageMeta } from '../hooks/usePageMeta'

interface FormState {
  name: string
  email: string
  message: string
}

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'success'; message: string }
  | { kind: 'error'; message: string }

const emptyForm: FormState = { name: '', email: '', message: '' }

export function Contact() {
  usePageMeta(
    'Contact — Michael Oladoye',
    'Have a problem worth solving, a product to build or an engineering challenge? Get in touch with Michael Oladoye.',
  )

  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please add a valid email.'
    if (form.message.trim().length < 10) next.message = 'A sentence or two is enough, but please add a little detail.'
    return next
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setStatus({ kind: 'error', message: 'Please check the fields above.' })
      return
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

    if (endpoint) {
      setStatus({ kind: 'sending' })
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!response.ok) throw new Error('Request failed')
        setStatus({
          kind: 'success',
          message: 'Message sent. I’ll get back to you as soon as I can.',
        })
        setForm(emptyForm)
      } catch {
        setStatus({
          kind: 'error',
          message: `The form could not send right now. Please email ${person.email} directly.`,
        })
      }
      return
    }

    const subject = encodeURIComponent(`Project enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`
    setStatus({
      kind: 'success',
      message: 'Your email client should open with the message ready to send. If it does not, use the email link on this page.',
    })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Chapter 07 — Contact</span>
            <span>{person.availability}</span>
          </div>
          <h1 className="page-hero__title">
            Have a problem <em>worth solving?</em>
          </h1>
          <p className="page-hero__lede">
            A product to build, a team to join, or an engineering challenge that needs a thoughtful pair of
            hands. I’d like to hear about it.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell contact-grid">
          <div>
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name ? (
                    <span className="field__error" id="contact-name-error">
                      {errors.name}
                    </span>
                  ) : null}
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email ? (
                    <span className="field__error" id="contact-email-error">
                      {errors.email}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">What are you working on?</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message ? (
                  <span className="field__error" id="contact-message-error">
                    {errors.message}
                  </span>
                ) : null}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
                <button type="submit" className="btn btn--accent" disabled={status.kind === 'sending'}>
                  {status.kind === 'sending' ? 'Sending…' : 'Send the message'}
                </button>
                <span className="muted" style={{ fontSize: 11 }}>
                  Opens a pre-filled email. No message is stored on this site.
                </span>
              </div>

              {status.kind === 'success' || status.kind === 'error' ? (
                <div className={`form__status${status.kind === 'error' ? ' form__status--error' : ''}`}>
                  {status.message}
                </div>
              ) : null}
            </form>
          </div>

          <aside className="contact-aside">
            <div className="contact-block">
              <h3>Email</h3>
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <button type="button" className="copy-btn" onClick={copyEmail}>
                {copied ? 'Copied' : 'Copy address'}
              </button>
            </div>

            <div className="contact-block">
              <h3>Elsewhere</h3>
              <div className="contact-socials">
                {socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                    {social.label} — {social.handle}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-block">
              <h3>Based in</h3>
              <p style={{ fontSize: 14 }}>{person.location}</p>
              <p className="contact-note" style={{ marginTop: 8 }}>
                Working with teams remotely and in person. Russian and English.
              </p>
            </div>

            <div className="contact-block">
              <h3>Prefer the short version?</h3>
              <ArrowLink href={resumeHref()}>Open the résumé</ArrowLink>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
