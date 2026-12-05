import { useEffect, useState } from 'react'
import { Calendar, CheckCircle2, Clock, Phone, Sparkles, User, X } from 'lucide-react'

const WHATSAPP_NUMBER = '919876543210'
const TIME_SLOTS = ['Morning', 'Afternoon', 'Evening']

const emptyForm = {
  treatment: '',
  date: '',
  slot: '',
  name: '',
  phone: '',
}

export default function BookingModal({ open, onClose, treatments, preselectedTreatment }) {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return undefined
    setSubmitted(false)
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
      setError('Please complete every field so we can hold the right chair time.')
      return
    }

    const message = [
      'Hello Aurelia Dental & Skin Studio,',
      'I would like to book a consultation.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Treatment: ${form.treatment}`,
      `Preferred date: ${form.date}`,
      `Time slot: ${form.slot}`,
    ].join('\n')

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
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
              Request sent
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              WhatsApp is opening with your details for{' '}
              <span className="font-medium text-sage">{form.treatment}</span> on {form.date} ({form.slot}).
              Our concierge will confirm the chair within a few minutes.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-sage px-8 text-sm font-semibold text-white transition hover:bg-sage-deep"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Private booking</p>
            <h3 id="booking-title" className="mt-2 font-serif text-3xl text-ink">
              Reserve a consultation
            </h3>
            <p className="mt-2 text-sm text-ink/60">Same-day slots are released at 8:00 AM. We reply on WhatsApp.</p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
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
                  placeholder="+91"
                  className="h-12 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none transition placeholder:text-ink/30 focus:border-sage"
                />
              </label>

              {error ? <p className="text-sm text-red-700">{error}</p> : null}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center rounded-full bg-sage text-sm font-semibold text-white transition hover:bg-sage-deep"
              >
                Confirm via WhatsApp
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
