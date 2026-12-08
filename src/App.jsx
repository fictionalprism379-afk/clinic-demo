import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Wallet,
  X,
} from 'lucide-react'
import BookingModal from './components/BookingModal.jsx'
import ReviewView from './components/ReviewView.jsx'
import SafeImage from './components/SafeImage.jsx'
import { getClinicParams } from './utils/urlParams.js'

// Single place to update contact details for any client
const CLINIC_CONFIG = {
  // Enter client's full international WhatsApp number (digits only, e.g. '971501234567' or '447700900123').
  // Leave blank ('') in demo mode so WhatsApp opens cleanly with the pre-filled booking message.
  whatsapp: '',
  phoneDisplay: '+1 (555) 014-8920',
  phoneHref: 'tel:+15550148920',
}

function buildWhatsAppHref(number, message) {
  const digits = number.replace(/\D/g, '')
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(message)}`
}

const DENTAL = [
  {
    name: 'Invisalign & Clear Aligners',
    duration: '45 min consult',
    benefit: 'Digitally planned, nearly invisible alignment with remote progress check-ins.',
    price: 'From $3,200',
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Porcelain Veneers',
    duration: '90 min design',
    benefit: 'Shade-matched smile architecture, finished in two private visits.',
    price: 'From $950 / tooth',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Single-Visit Implants',
    duration: '60–90 min',
    benefit: 'CBCT-guided placement with same-day provisional when clinically indicated.',
    price: 'From $2,400',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Painless Root Canal',
    duration: '50 min',
    benefit: 'Rotary endodontics under magnification — most cases complete in one sitting.',
    price: 'From $650',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
  },
]

const SKIN = [
  {
    name: 'Medical Hydrafacial',
    duration: '60 min',
    benefit: 'Lymphatic cleanse, peel, and LED — no downtime, visible glow by evening.',
    price: 'From $220',
    image:
      'https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Laser Hair Reduction',
    duration: '20–40 min',
    benefit: 'FDA-cleared diode laser for all skin tones, mapped in six-session protocols.',
    price: 'From $150 / session',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Clinical Anti-Aging',
    duration: '30 min consult',
    benefit: 'Physician-led injectables and biostimulators, never a spa menu.',
    price: 'From $420',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Pigment & Peel Protocol',
    duration: '45 min',
    benefit: 'Prescription-strength peels for melasma and post-acne marks.',
    price: 'From $240',
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80',
  },
]

const ALL_TREATMENTS = [
  ...DENTAL.map((item) => ({ ...item, category: 'Dental' })),
  ...SKIN.map((item) => ({ ...item, category: 'Skin' })),
]

const DOCTORS = [
  {
    name: 'Dr. Claire Bennett',
    title: 'DDS, Prosthodontics',
    years: '14 years',
    specialties: 'Smile design, porcelain veneers, full-mouth rehabilitation',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Dr. Rohan Kapoor',
    title: 'DDS, Implantology & Endodontics',
    years: '11 years',
    specialties: 'Dental implants, microscopic endodontics, sedation dentistry',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Dr. Elena Morales',
    title: 'MD, Dermatology',
    years: '12 years',
    specialties: 'Clinical lasers, pigmentation protocols, physician injectables',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80',
  },
]

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Painless Modern Tech',
    copy: 'Digital scans, intra-oral cameras, and computer-controlled anesthesia. Most guests never feel the needle.',
  },
  {
    icon: Wallet,
    title: 'Transparent Pricing',
    copy: 'A written treatment plan and estimate before we begin. No surprise add-ons, with flexible 0% payment plans over $1,000.',
  },
  {
    icon: Timer,
    title: 'Zero Wait-Time Scheduling',
    copy: 'Private chairs, buffered slots, and a concierge who texts if we are running even five minutes late.',
  },
  {
    icon: ShieldCheck,
    title: 'Hospital-Grade Sterilization',
    copy: 'Class B autoclaves, single-use instruments, and an open sterilization bay you can actually see.',
  },
]

const REVIEWS = [
  {
    name: 'Sarah Jenkins',
    tag: 'Porcelain Veneers · Verified Patient',
    quote:
      'I had been quoted a fortune for a smile makeover elsewhere. Claire designed eight veneers that look like my teeth — just the version I always wanted.',
  },
  {
    name: 'David Lindqvist',
    tag: 'Dental Implant · Verified Patient',
    quote:
      'Same-day implant, no waiting room theatre. They explained every cost in writing before I sat down. That alone is why I switched clinics.',
  },
  {
    name: 'Nadia Al-Mansoor',
    tag: 'Medical Hydrafacial · Verified Patient',
    quote:
      'Elena treats skin like medicine, not a spa menu. My pigmentation protocol is documented, photographed, and actually working.',
  },
]

function App() {
  const { clinic, town, treatment, view } = getClinicParams()
  const [menuOpen, setMenuOpen] = useState(false)
  const [tab, setTab] = useState('dental')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [selectedTreatment, setSelectedTreatment] = useState('')

  useEffect(() => {
    document.title =
      view === 'review'
        ? `${clinic} · Share Your Visit Feedback`
        : `${clinic} | ${town} · ${treatment}`
  }, [clinic, town, treatment, view])

  if (view === 'review') {
    return <ReviewView clinic={clinic} town={town} />
  }

  const clinicInitial = clinic.trim().charAt(0).toUpperCase() || 'S'
  const whatsappHref = buildWhatsAppHref(
    CLINIC_CONFIG.whatsapp,
    `Hi ${clinic}, I'd like to enquire about ${treatment} availability.`
  )
  const defaultBookingTreatment =
    treatment.toLowerCase() === 'consultation' ? '' : treatment
  const modalTreatments = ALL_TREATMENTS.some(
    (item) => item.name.toLowerCase() === treatment.toLowerCase()
  )
    ? ALL_TREATMENTS
    : [{ name: treatment, category: 'Featured' }, ...ALL_TREATMENTS]

  function openBooking(treatmentName = defaultBookingTreatment) {
    setSelectedTreatment(treatmentName)
    setBookingOpen(true)
    setMenuOpen(false)
  }

  const cards = tab === 'dental' ? DENTAL : SKIN

  return (
    <div className="min-h-svh bg-alabaster text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-alabaster/90 backdrop-blur-md">
        <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sage text-[11px] font-semibold tracking-wide text-white">
              {clinicInitial}
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[17px] tracking-tight">{clinic}</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink/50">
                {town} · Dental &amp; Skin
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-ink/70 md:flex">
            <a href="#treatments" className="transition hover:text-sage">
              Treatments
            </a>
            <a href="#doctors" className="transition hover:text-sage">
              Doctors
            </a>
            <a href="#results" className="transition hover:text-sage">
              Results
            </a>
            <a href="#reviews" className="transition hover:text-sage">
              Reviews
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden h-10 items-center rounded-full bg-sage px-5 text-[13px] font-semibold text-white transition hover:bg-sage-deep sm:inline-flex"
            >
              Book {treatment}
            </button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <div className="border-t border-line px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a href="#treatments" onClick={() => setMenuOpen(false)}>
                Treatments
              </a>
              <a href="#doctors" onClick={() => setMenuOpen(false)}>
                Doctors
              </a>
              <a href="#results" onClick={() => setMenuOpen(false)}>
                Results
              </a>
              <a href="#reviews" onClick={() => setMenuOpen(false)}>
                Reviews
              </a>
              <button
                type="button"
                onClick={() => openBooking()}
                className="mt-1 h-11 rounded-full bg-sage text-white"
              >
                Book {treatment}
              </button>
            </div>
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sage">
                Private clinical studio in {town} · {treatment}
              </p>
              <h1 className="mt-4 max-w-xl font-serif text-[2.35rem] leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
                Precision Dentistry &amp; Clinical Skin Care in {town}
              </h1>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink/65">
                At {clinic}, specialists — not a rotating roster — see you for tailored {treatment} appointments,
                digital dentistry, and physician-led skin care in a waiting room that never actually waits.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-sage px-6 text-sm font-semibold text-white transition hover:bg-sage-deep"
                >
                  Book {treatment}
                  <ArrowUpRight size={16} />
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink transition hover:border-sage hover:text-sage"
                >
                  <MessageCircle size={16} />
                  WhatsApp Concierge
                </a>
              </div>
            </div>

            <div className="relative">
              <SafeImage
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1400&q=80"
                alt={`${clinic} treatment suite`}
                fallbackClass="aspect-[4/5] rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(15,76,92,0.45)] sm:aspect-[5/6]"
                className="min-h-full"
              />
              <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur sm:left-8 sm:right-8">
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] font-medium text-ink/75">
                  <span className="inline-flex items-center gap-1">
                    <Star size={13} className="fill-gold text-gold" />
                    4.9★ Google Rating
                  </span>
                  <span className="hidden h-3 w-px bg-line sm:block" />
                  <span>4,200+ Happy Patients</span>
                  <span className="hidden h-3 w-px bg-line sm:block" />
                  <span>Same-Day Appointments</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="treatments" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Clinical menu</p>
                <h2 className="mt-2 font-serif text-4xl tracking-tight">Treatments, not packages</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">
                  Every protocol is planned in-chair. Starting prices include specialist consultation and digital
                  diagnostics.
                </p>
              </div>
              <div className="inline-flex rounded-full border border-line bg-white p-1">
                <button
                  type="button"
                  onClick={() => setTab('dental')}
                  className={`h-10 rounded-full px-5 text-sm font-semibold transition ${
                    tab === 'dental' ? 'bg-sage text-white' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  Dental Care
                </button>
                <button
                  type="button"
                  onClick={() => setTab('skin')}
                  className={`h-10 rounded-full px-5 text-sm font-semibold transition ${
                    tab === 'skin' ? 'bg-sage text-white' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  Skin &amp; Aesthetics
                </button>
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {cards.map((item) => (
                <article
                  key={item.name}
                  className="group overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-32px_rgba(15,76,92,0.45)]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    fallbackClass="h-48"
                    className="transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-2xl leading-snug">{item.name}</h3>
                      <span className="shrink-0 rounded-full bg-sage-mist px-3 py-1 text-[11px] font-semibold text-sage">
                        {item.duration}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">{item.benefit}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <p className="text-sm font-semibold text-sage">{item.price}</p>
                      <button
                        type="button"
                        onClick={() => openBooking(item.name)}
                        className="text-sm font-semibold text-ink underline-offset-4 transition hover:text-sage hover:underline"
                      >
                        Book This
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="doctors" className="border-t border-line bg-white/50">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">The studio</p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight">Meet the specialists</h2>
            <p className="mt-3 max-w-xl text-sm text-ink/60">
              You will not be handed to a junior after the consult. The name on your file is the clinician in the chair.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {DOCTORS.map((doctor) => (
                <article key={doctor.name} className="overflow-hidden rounded-3xl border border-line bg-alabaster">
                  <SafeImage src={doctor.image} alt={doctor.name} fallbackClass="h-72" className="object-top" />
                  <div className="p-6">
                    <h3 className="font-serif text-2xl">{doctor.name}</h3>
                    <p className="mt-1 text-sm font-medium text-sage">{doctor.title}</p>
                    <p className="mt-3 text-sm text-ink/55">{doctor.years} in practice</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink/70">{doctor.specialties}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="results" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-3">
              <SafeImage
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
                alt="Smile result"
                fallbackClass="h-52 rounded-2xl sm:h-64"
              />
              <SafeImage
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80"
                alt="Skin result"
                fallbackClass="mt-8 h-52 rounded-2xl sm:h-64"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Quiet confidence</p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight">Results that still look like you</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                We photograph every case in the same north-light studio. If a result cannot be shown honestly, we do
                not offer the treatment. Ask to see cases that match your age, skin, and bite — not a filtered gallery.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-sage text-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">The difference</p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight">Why patients switch to us</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <article key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <feature.icon size={22} className="text-gold" />
                  <h3 className="mt-4 font-serif text-2xl">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{feature.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Verified visits</p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight">Patient reviews</h2>
              <div className="mt-8 space-y-4">
                {REVIEWS.map((review) => (
                  <article key={review.name} className="rounded-3xl border border-line bg-white p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{review.name}</p>
                        <p className="text-xs text-ink/50">{review.tag}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-sage-mist px-2.5 py-1 text-[11px] font-semibold text-sage">
                        <BadgeCheck size={13} /> Google
                      </span>
                    </div>
                    <div className="mt-3 flex gap-0.5 text-gold">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} size={13} className="fill-gold" />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink/70">{review.quote}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-3xl border border-line bg-white p-7">
                <div className="flex items-center gap-2 text-sage">
                  <Clock3 size={18} />
                  <h3 className="font-serif text-2xl text-ink">Clinic hours</h3>
                </div>
                <ul className="mt-5 space-y-3 text-sm">
                  <li className="flex justify-between border-b border-line pb-3">
                    <span className="text-ink/55">Monday – Saturday</span>
                    <span className="font-medium">9:30 AM – 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-ink/55">Sunday</span>
                    <span className="font-medium">10:00 AM – 2:00 PM</span>
                  </li>
                </ul>
                <p className="mt-4 text-xs text-ink/50">Last appointment seated 45 minutes before close.</p>
              </div>

              <div className="rounded-3xl border border-line bg-white p-7">
                <div className="flex items-center gap-2 text-sage">
                  <MapPin size={18} />
                  <h3 className="font-serif text-2xl text-ink">Visit us</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  Suite 402, {clinic}
                  <br />
                  {town} · By Appointment
                </p>
                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={CLINIC_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sage transition hover:text-sage-deep"
                  >
                    <Phone size={15} />
                    {CLINIC_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sage transition hover:text-sage-deep"
                  >
                    <MessageCircle size={15} />
                    WhatsApp the clinic
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-sage text-sm font-semibold text-white transition hover:bg-sage-deep"
                >
                  Book {treatment}
                </button>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-xs text-ink/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {clinic} · {town}. Private Clinical Practice.</p>
          <p>Featured: {treatment} · Custom-built for {clinic}</p>
        </div>
      </footer>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        treatments={modalTreatments}
        preselectedTreatment={selectedTreatment}
        whatsappNumber={CLINIC_CONFIG.whatsapp}
        clinicName={clinic}
      />
    </div>
  )
}

export default App