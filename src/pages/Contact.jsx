import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="page-shell max-w-2xl">
      <h1 className="section-title">Contact</h1>
      <p className="section-lead">
        Questions about RagheedBookStore or this coursework project? Send a message —
        this form is client-side only for the demo.
      </p>

      {sent ? (
        <div
          className="mt-8 rounded-md border border-sage-400/40 bg-sage-50 px-4 py-5 text-sage-700"
          role="status"
        >
          Thanks, {form.name || 'friend'}! Your message was recorded locally for
          this demo.
        </div>
      ) : (
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-ink-800">Name</span>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 text-ink-900 outline-none ring-sage-500 focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-ink-800">Email</span>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 text-ink-900 outline-none ring-sage-500 focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-ink-800">Message</span>
            <textarea
              required
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 text-ink-900 outline-none ring-sage-500 focus:ring-2"
            />
          </label>
          <button type="submit" className="btn-primary">
            Send message
          </button>
        </form>
      )}
    </div>
  )
}
