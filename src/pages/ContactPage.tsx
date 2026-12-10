import { useState, type FormEvent } from 'react'
import { siteInfo } from '../data/mockData'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const initialForm: FormState = {
  name: '',
  email: '',
  subject: 'General Inquiry',
  message: '',
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.')
      return
    }

    setError('')
    setSubmitted(true)
  }

  function handleReset() {
    setForm(initialForm)
    setSubmitted(false)
    setError('')
  }

  return (
    <div className="page">
      <section className="page-header">
        <span className="eyebrow">Contact</span>
        <h1>Get in touch with us</h1>
        <p className="lead">
          Have a question or a project in mind? Send us a note and our team
          will respond within one business day.
        </p>
      </section>

      <section className="contact-layout">
        <aside className="contact-details">
          <div className="card">
            <h2>Contact Information</h2>
            <dl className="info-list">
              <div>
                <dt>Email</dt>
                <dd>{siteInfo.email}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{siteInfo.phone}</dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>{siteInfo.address}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{siteInfo.hours}</dd>
              </div>
            </dl>
          </div>
        </aside>

        <div className="contact-form-wrap">
          {submitted ? (
            <div className="card success-card" role="status">
              <h2>Message Sent</h2>
              <p>
                Thanks, <strong>{form.name}</strong>! We received your inquiry
                about <strong>{form.subject}</strong> and will reply to{' '}
                <strong>{form.email}</strong> soon.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="card contact-form" onSubmit={handleSubmit} noValidate>
              <h2>Send a Message</h2>

              {error ? (
                <p className="form-error" role="alert">
                  {error}
                </p>
              ) : null}

              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="New Project">New Project</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Support">Support</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell us a little about what you're looking for..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
