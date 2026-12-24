'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { site } from '@/lib/site'

const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const channels: { icon: ReactNode; label: string; href?: string }[] = [
  { icon: <Mail className="size-5" />, label: site.email, href: `mailto:${site.email}` },
  { icon: <GithubIcon className="size-5" />, label: display(site.github), href: site.github },
  { icon: <LinkedinIcon className="size-5" />, label: display(site.linkedin), href: site.linkedin },
  { icon: <MapPin className="size-5" />, label: site.location },
]

const fieldClass =
  'w-full rounded-md border border-border bg-background/60 px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground focus:border-primary/60 focus:outline-none'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')

  const update = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setError('')
  }

  // No backend yet: hand the message to the visitor's email app, pre-filled.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Fill in your name, email and message first.')
      return
    }
    const subject = `Portfolio message from ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="m-auto w-full max-w-6xl px-6 py-8 md:px-10">
      <h2 className="mb-10 font-serif text-4xl font-medium text-foreground md:text-5xl">Get in touch</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card/60 p-7 md:p-9">
          <h3 className="text-2xl font-semibold text-foreground">Contact information</h3>
          <p className="mt-2 text-muted-foreground">Feel free to reach out through any of these channels.</p>

          <ul className="mt-8 space-y-5">
            {channels.map((c) => (
              <li key={c.label} className="flex items-center gap-4 text-foreground/90">
                <span className="text-muted-foreground" aria-hidden="true">
                  {c.icon}
                </span>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="break-all transition-colors hover:text-primary"
                  >
                    {c.label}
                  </a>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-7 md:p-9">
          <h3 className="text-2xl font-semibold text-foreground">Send a message</h3>
          <p className="mt-2 text-muted-foreground">I’ll get back to you as soon as possible.</p>

          <form onSubmit={onSubmit} noValidate className="mt-8 space-y-4">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input type="text" name="name" placeholder="Your name" autoComplete="name" value={form.name} onChange={update('name')} className={fieldClass} />
            </label>
            <label className="block">
              <span className="sr-only">Your email</span>
              <input type="email" name="email" placeholder="Your email" autoComplete="email" value={form.email} onChange={update('email')} className={fieldClass} />
            </label>
            <label className="block">
              <span className="sr-only">Your message</span>
              <textarea name="message" placeholder="Your message" rows={5} value={form.message} onChange={update('message')} className={`${fieldClass} resize-y`} />
            </label>

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-md bg-foreground px-4 py-3 font-medium text-background transition-opacity hover:opacity-90"
            >
              <Send className="size-4" aria-hidden="true" />
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
