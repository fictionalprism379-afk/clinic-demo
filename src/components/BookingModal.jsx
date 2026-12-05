import { useEffect, useState } from 'react'
import { Calendar, CheckCircle2, Clock, Mail, MessageCircle, Phone, Sparkles, User, X } from 'lucide-react'

const TIME_SLOTS = ['Morning', 'Afternoon', 'Evening']

const emptyForm = {
  channel: 'whatsapp',
  treatment: '',
  date: '',
  slot: '',
  name: '',
  phone: '',
  email: '',
}

export default function BookingModal({
  open,
  onClose,
  treatments,
  preselectedTreatment,
  whatsappNumber = '',
  clinicName = 'Aurelia Dental & Skin Studio',
}) {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return undefined
    setSubmitted(false)
    setWhatsappUrl('')
    setError('')
    setForm({
      ...emptyForm,
      treatment: preselectedTreatment || '',
    })
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open, preselectedTreatment])

  if (!open) return null

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.treatment || !form.date || !form.slot || !form.name.trim() || !form.phone.trim()) {
      setError('Please complete all required fields so we can hold the right chair time.')
      return
    }
    if (form.channel === 'email' && !form.email.trim()) {
      setError('Please enter your email address so our concierge can send your confirmation.')
      return
    }

    if (form.channel === 'whatsapp') {
      const message = [
        `Hello ${clinicName},`,
        'I would like to book a consultation:',
        '',
        `Treatment: ${form.treatment}`,
        `Preferred date: ${form.date}`,
        `Time slot: ${form.slot}`,
        `Name: ${form.name.trim()}`,
        `Phone: ${form.phone.trim()}`,
      ].join('\n')

      const digits = whatsappNumber.replace(/\D/g, '')
      const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/'
      const url = `${base}?text=${encodeURIComponent(message)}`

      setWhatsappUrl(url)
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      setWhatsappUrl('')
    }

    setError('')
    setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close booking overlay"
        className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-line bg-alabaster p-6 shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-line p-2 text-ink/60 transition hover:border-sage hover:text-sage"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto text-sage" size={44} />
            <h3 id="booking-title" className="mt-4 font-serif text-3xl text-ink">
              {form.channel === 'whatsapp' ? 'Ready in WhatsApp' : 'Request received'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {form.channel === 'whatsapp' ? (
                <>
                  WhatsApp is opening with your details for{' '}
                  <span className="font-medium text-sage">{form.treatment}</span> on {form.date} ({form.slot}).
                  Tap send and our concierge will confirm your chair within minutes.
                </>
              ) : (
                <>
                  We have logged your request for{' '}
                  <span className="font-medium text-sage">{form.treatment}</span> on {form.date} ({form.slot}).
                  Our front desk will confirm your appointment at <span className="font-medium text-ink">{form.email}</span> shortly.
                </>
              )}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {form.channel === 'whatsapp' && whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sage px-7 text-sm font-semibold text-white transition hover:bg-sage-deep"
                >
                  <MessageCircle size={16} />
                  Open WhatsApp Chat
                </a>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                className={`inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-semibold transition ${
                  form.channel === 'whatsapp'
                    ? 'border border-line bg-white text-ink hover:border-sage hover:text-sage'
                    : 'bg-sage text-white hover:bg-sage-deep'
                }`}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Private booking</p>
            <h3 id="booking-title" className="mt-2 font-serif text-3xl text-ink">
              Reserve a consultation
            </h3>
            <p className="mt-2 text-sm text-ink/60">
              Same-day slots release at 8:00 AM. Choose instant WhatsApp concierge or email confirmation.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <fieldset>
                <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-ink/55">
                  Confirmation channel
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => update('channel', 'whatsapp')}
                    className={`flex h-11 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${
                      form.channel === 'whatsapp'
                        ? 'border-sage bg-sage text-white'
                        : 'border-line bg-white text-ink/70 hover:border-sage'
                    }`}
                  >
                    <MessageCircle size={14} />
                    WhatsApp (Fastest)
                  </button>
                  <button
                    type="button"
                    onClick={() => update('channel', 'email')}
                    className={`flex h-11 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${
                      form.channel === 'email'
                        ? 'border-sage bg-sage text-white'
                        : 'border-line bg-white text-ink/70 hover:border-sage'
                    }`}
                  >
                    <Mail size={14} />
                    Email / Callback
                  </button>
                </div>
              </fieldset>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/55">
                  <Sparkles size={13} /> Treatment
                </span>
                <select
                  value={form.treatment}
                  onChange={(event) => update('treatment', event.target.value)}
                  className="h-12 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none transition focus:border-sage"
                >
                  <option value="">Select a treatment</option>
                  {treatments.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.category} — {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/55">
                    <Calendar size={13} /> Preferred date
                  </span>
                  <input
                    type="date"
                    value={form.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(event) => update('date', event.target.value)}
                    className="h-12 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none transition focus:border-sage"
                  />
                </label>
                <fieldset>
                  <legend className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/55">
                    <Clock size={13} /> Time slot
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => update('slot', slot)}
                        className={`h-12 rounded-xl border text-xs font-semibold transition ${
                          form.slot === slot
                            ? 'border-sage bg-sage text-white'
                            : 'border-line bg-white text-ink/70 hover:border-sage'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/55">
                  <User size={13} /> Full name
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  placeholder="As on your ID"
                  className="h-12 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none transition placeholder:text-ink/30 focus:border-sage"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/55">
                  <Phone size={13} /> Phone number
                </span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  placeholder="Include country code (e.g. +971 / +44 / +1)"
                  className="h-12 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none transition placeholder:text-ink/30 focus:border-sage"
                />
              </label>

              {form.channel === 'email' ? (
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/55">
                    <Mail size={13} /> Email address
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none transition placeholder:text-ink/30 focus:border-sage"
                  />
                </label>
              ) : null}

              {error ? <p className="text-sm text-red-700">{error}</p> : null}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-sage text-sm font-semibold text-white transition hover:bg-sage-deep"
              >
                {form.channel === 'whatsapp' ? (
                  <>
                    <MessageCircle size={16} />
                    Confirm via WhatsApp
                  </>
                ) : (
                  <>
                    <Mail size={16} />
                    Request Consultation
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}