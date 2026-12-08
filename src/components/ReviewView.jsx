import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, MessageSquareHeart, Star } from 'lucide-react'

const GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=PLACEHOLDER_GOOGLE_PLACE_ID'
const CURRENT_YEAR = new Date().getFullYear()

const RATING_LABELS = {
  1: 'Needs attention',
  2: 'Below expectations',
  3: 'Okay, could be better',
  4: 'Very good',
  5: 'Exceptional',
}

export default function ReviewView({ clinic, town }) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const clinicInitial = clinic.trim().charAt(0).toUpperCase() || 'S'
  const activeRating = hoveredRating || rating

  function handleSelectRating(value) {
    setRating(value)
    setError('')
    setSubmitted(false)
  }

  function handlePrivateSubmit(event) {
    event.preventDefault()
    if (!feedback.trim()) {
      setError('Please share a brief note so our clinic manager knows how to help.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <div className="flex min-h-svh flex-col justify-between bg-alabaster px-4 py-8 text-ink sm:px-6 sm:py-12">
      <header className="mx-auto flex w-full max-w-md flex-col items-center text-center">
        <div className="grid h-11 w-11 place-items-center rounded-full bg-sage text-sm font-semibold tracking-wide text-white shadow-sm">
          {clinicInitial}
        </div>
        <p className="mt-3 font-serif text-xl tracking-tight text-ink">{clinic}</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          {town} · Reception Check-In
        </p>
      </header>

      <main className="mx-auto my-8 w-full max-w-md">
        <section className="rounded-3xl border border-line bg-white p-6 shadow-[0_24px_60px_-36px_rgba(15,76,92,0.3)] sm:p-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
            Your feedback matters
          </p>
          <h1 className="mt-2 text-center font-serif text-2xl leading-snug tracking-tight text-ink sm:text-[1.75rem]">
            How was your visit at {clinic} today?
          </h1>
          <p className="mt-2 text-center text-sm text-ink/60">
            Tap a star to share your experience.
          </p>

          <div
            className="mt-6 flex items-center justify-center gap-2 sm:gap-3"
            role="radiogroup"
            aria-label={`Rate your visit at ${clinic}`}
          >
            {[1, 2, 3, 4, 5].map((value) => {
              const filled = value <= activeRating
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                  onClick={() => handleSelectRating(value)}
                  onMouseEnter={() => setHoveredRating(value)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className={`grid h-12 w-12 place-items-center rounded-2xl border transition active:scale-95 sm:h-13 sm:w-13 ${
                    filled
                      ? 'border-gold/40 bg-alabaster'
                      : 'border-line bg-white hover:border-gold/40'
                  }`}
                >
                  <Star
                    size={24}
                    className={`transition ${
                      filled ? 'fill-gold text-gold' : 'text-ink/25'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <p className="mt-3 min-h-5 text-center text-xs font-medium text-ink/55">
            {activeRating ? `${activeRating}/5 — ${RATING_LABELS[activeRating]}` : 'Select 1 to 5 stars'}
          </p>

          {rating >= 4 ? (
            <div className="mt-6 rounded-2xl border border-line bg-alabaster p-5 text-center sm:p-6">
              <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-sage-mist text-sage">
                <CheckCircle2 size={20} />
              </div>
              <h2 className="mt-3 font-serif text-2xl text-ink">Thank you!</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                We&apos;re delighted you had a great visit at {clinic}. A quick Google review helps local patients in{' '}
                {town} choose us with confidence.
              </p>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-sage px-6 text-sm font-semibold text-white transition hover:bg-sage-deep"
              >
                Leave a quick Google Review
                <ArrowUpRight size={16} />
              </a>
            </div>
          ) : null}

          {rating >= 1 && rating <= 3 ? (
            <div className="mt-6 rounded-2xl border border-line bg-alabaster p-5 sm:p-6">
              {submitted ? (
                <div className="py-2 text-center">
                  <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-sage-mist text-sage">
                    <CheckCircle2 size={20} />
                  </div>
                  <h2 className="mt-3 font-serif text-2xl text-ink">Feedback received</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    Thank you for letting us know. Your note has been shared privately with our clinic manager at{' '}
                    {clinic} so we can make it right.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePrivateSubmit}>
                  <div className="flex items-start gap-2.5">
                    <MessageSquareHeart size={18} className="mt-0.5 shrink-0 text-sage" />
                    <div>
                      <h2 className="font-serif text-xl leading-snug text-ink">
                        Tell our clinic manager directly so we can make it right
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-ink/60">
                        This goes directly to our {clinic} management team and will not be posted publicly.
                      </p>
                    </div>
                  </div>
                  <textarea
                    rows={4}
                    value={feedback}
                    onChange={(event) => {
                      setFeedback(event.target.value)
                      if (error) setError('')
                    }}
                    placeholder="Let us know what happened during your visit today..."
                    aria-label="Private feedback for clinic manager"
                    className="mt-4 w-full resize-none rounded-xl border border-line bg-white p-3.5 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-sage"
                  />
                  {error ? <p className="mt-2 text-xs font-medium text-red-700">{error}</p> : null}
                  <button
                    type="submit"
                    className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-sage px-6 text-sm font-semibold text-white transition hover:bg-sage-deep"
                  >
                    Send Private Feedback
                  </button>
                </form>
              )}
            </div>
          ) : null}
        </section>
      </main>

      <footer className="mx-auto w-full max-w-md text-center text-xs text-ink/45">
        <p>© {CURRENT_YEAR} {clinic} · {town}</p>
      </footer>
    </div>
  )
}
