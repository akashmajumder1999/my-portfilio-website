import { useState } from 'react'
import emailjs from '@emailjs/browser'
import '../styles/Contact.css'
import SocialIcon from './SocialIcon'

function ArrowUpRight() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

const initialForm = { from_name: '', from_email: '', subject: '', message: '' }

function Contact({ email, socialLinks }) {
  return (
    <section className="contact section-wrap" id="contact">
      <div className="contact-panel">
        <div><p className="eyebrow">05 / Start a conversation</p><h2>Have an idea?<br /><em>Let&apos;s make it real.</em></h2></div>
        <div className="contact-side">
          <p>Have a question, a project, or just want to say hello? I&apos;d be happy to connect.</p>
          {email ? <a className="email-link" href={`mailto:${email}`}>{email} <ArrowUpRight /></a> : <span className="email-link email-placeholder">Email address coming soon</span>}
          <div className="social-links">
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit Akash on LinkedIn"><SocialIcon name="linkedin" /> LinkedIn</a>
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.from_name.trim()) nextErrors.from_name = 'Please enter your name.'
    if (!form.from_email.trim()) nextErrors.from_email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.from_email)) nextErrors.from_email = 'Please enter a valid email address.'
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.'
    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' })
      return
    }

    const { VITE_EMAILJS_SERVICE_ID: serviceId, VITE_EMAILJS_TEMPLATE_ID: templateId, VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env
    if (!serviceId || !templateId || !publicKey) {
      console.error('[EmailJS] Missing configuration:', {
        serviceIdConfigured: Boolean(serviceId),
        templateIdConfigured: Boolean(templateId),
        publicKeyConfigured: Boolean(publicKey),
      })
      setStatus({ type: 'error', message: 'The contact form is not configured yet. Add the EmailJS credentials from .env.example.' })
      return
    }

    setStatus({ type: 'loading', message: 'Sending your message…' })
    try {
      await emailjs.send(serviceId, templateId, {
        from_name: form.from_name.trim(),
        from_email: form.from_email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      }, publicKey)
      setForm(initialForm)
      setErrors({})
      setStatus({ type: 'success', message: 'Thanks — your message has been sent successfully.' })
    } catch (error) {
      const errorCode = error?.status ?? 'unknown'
      const errorMessage = error?.text ?? error?.message ?? String(error)
      console.error('[EmailJS] Send failed:', {
        errorCode,
        errorMessage,
        error,
      })
      setStatus({ type: 'error', message: `We could not send your message (${errorCode}). ${errorMessage}` })
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="contact-name">Full Name</label>
        <input id="contact-name" name="from_name" type="text" value={form.from_name} onChange={updateField} aria-invalid={Boolean(errors.from_name)} aria-describedby={errors.from_name ? 'contact-name-error' : undefined} />
        {errors.from_name && <span className="field-error" id="contact-name-error">{errors.from_name}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Email Address</label>
        <input id="contact-email" name="from_email" type="email" value={form.from_email} onChange={updateField} aria-invalid={Boolean(errors.from_email)} aria-describedby={errors.from_email ? 'contact-email-error' : undefined} />
        {errors.from_email && <span className="field-error" id="contact-email-error">{errors.from_email}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" type="text" value={form.subject} onChange={updateField} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'contact-subject-error' : undefined} />
        {errors.subject && <span className="field-error" id="contact-subject-error">{errors.subject}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows="5" value={form.message} onChange={updateField} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
        {errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}
      </div>
      <button className="send-message-button" type="submit" disabled={status.type === 'loading'}>
        {status.type === 'loading' ? 'Sending…' : 'Send Message'} <ArrowUpRight />
      </button>
      {status.message && <p className={`form-status form-status-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.message}</p>}
    </form>
  )
}

export default Contact
