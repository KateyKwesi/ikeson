'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight, Banknote, Car, Check, Mail, MapPin, Menu, Phone, ShieldCheck, SprayCan, Wrench } from 'lucide-react'

const services = [
  {
    id: 'cleaning',
    number: '01',
    eyebrow: "Ike's Cleaning Network",
    title: 'Cleaning for homes, offices, Airbnb rooms, and newly built spaces.',
    summary:
      'We handle deep cleaning, office cleaning, move-in cleaning, move-out cleaning, and post-construction clean-up. The work is neat, organised, and done with the right supplies.',
    icon: SprayCan,
    accent: '#16a3ff',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=90',
    chips: ['Home cleaning', 'Office cleaning', 'Airbnb cleaning', 'Post-construction'],
  },
  {
    id: 'mobile-money',
    number: '02',
    eyebrow: 'Mobile Money Services',
    title: 'MTN Momo and Vodafone Cash service when you need to move money fast.',
    summary:
      'Send, receive, and handle mobile money transactions without stress. Come in, tell us what you need, and we will help you finish it quickly.',
    icon: Banknote,
    accent: '#a3e635',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1800&q=90',
    chips: ['MTN Momo', 'Vodafone Cash', 'Quick service', 'Friendly support'],
  },
  {
    id: 'steel',
    number: '03',
    eyebrow: 'Steel Bending Works',
    title: 'Steel bending, welding, railings, gates, fabrication, and repairs.',
    summary:
      'We work on railings, gates, welding jobs, steel bending, and repairs. Bring the idea or the measurement and we will discuss the best way to do it.',
    icon: Wrench,
    accent: '#facc15',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1800&q=90',
    chips: ['Railings', 'Gates', 'Welding', 'Repairs'],
  },
  {
    id: 'cars',
    number: '04',
    eyebrow: 'Car Dealership',
    title: 'Buy or sell a car with clear guidance from start to finish.',
    summary:
      'We help people buy and sell new and pre-owned vehicles. Tell us your budget, brand, or car type and we will guide you through the next step.',
    icon: Car,
    accent: '#fb7185',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=90',
    chips: ['Buy cars', 'Sell cars', 'Pre-owned', 'All major brands'],
  },
]

const contact = {
  phone: '0245 595 556',
  phoneHref: '+233245595556',
  email: 'ikeson25enterprise@gmail.com',
  location: 'Kasseh Ada, Ghana',
}

const heroImage = 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=2200&q=90'

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('cleaning')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_type: formData.get('service'),
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          message: formData.get('message'),
        }),
      })

      if (!response.ok) {
        throw new Error('Request failed')
      }

      form.reset()
      setSelectedService('cleaning')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen bg-[#080b10] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080b10]/78 backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 lg:px-10">
          <a href="#top" className="flex items-center" aria-label="Ikeson25 home">
            <img src="/ikeson25-wordmark.svg" alt="Ikeson25 Express Enterprise" className="h-12 w-auto" />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-bold text-white/62 md:flex">
            <a className="transition hover:text-white" href="#services">
              Services
            </a>
            <a className="transition hover:text-white" href="#why">
              Proof
            </a>
            <a className="transition hover:text-white" href="#quote">
              Quote
            </a>
          </nav>

          <a
            href={`tel:${contact.phoneHref}`}
            className="hidden h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-black text-[#080b10] transition hover:bg-[#a3e635] md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {contact.phone}
          </a>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
        {mobileOpen && (
          <nav className="grid gap-1 border-t border-white/10 bg-[#080b10] px-5 py-4 text-sm font-bold text-white/70 md:hidden">
            {[
              ['Services', '#services'],
              ['Proof', '#why'],
              ['Quote', '#quote'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <a key={href} className="rounded-md px-3 py-3 hover:bg-white/8 hover:text-white" href={href} onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" className="relative overflow-hidden pt-20">
        <div className="absolute inset-y-20 right-0 w-[48vw] bg-white/[0.03]" />
        <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-[1440px] items-center gap-12 px-5 py-20 lg:grid-cols-[.92fr_1.08fr] lg:px-10">
          <div>
            <p className="mb-8 text-xs font-black uppercase tracking-[0.28em] text-[#a3e635]">Ikeson25 Express Enterprise</p>
            <h1 className="max-w-5xl text-6xl font-black leading-[0.86] tracking-tight sm:text-7xl lg:text-8xl">
              Four services. One number to call.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/62">
              Ikeson25 Express Enterprise helps with cleaning, mobile money, steel works, and car deals. Choose the service you need and contact us directly.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#services" className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-black text-[#080b10] transition hover:bg-[#16a3ff]">
                Explore services
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${contact.phoneHref.replace('+', '')}`}
                className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-black text-white transition hover:border-[#a3e635] hover:text-[#a3e635]"
              >
                WhatsApp now
              </a>
            </div>
          </div>

          <div className="relative min-h-[72vh] overflow-hidden">
            <img src={heroImage} alt="Professional cleaning supplies" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b10] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 border-t border-white/15 bg-[#080b10]/72 p-6 backdrop-blur-xl">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#a3e635]">Call us today</p>
              <a href={`tel:${contact.phoneHref}`} className="mt-2 block text-4xl font-black tracking-tight">
                {contact.phone}
              </a>
              <p className="mt-3 flex items-center gap-2 text-sm font-bold text-white/62">
                <MapPin className="h-4 w-4" />
                {contact.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 py-24 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-[.65fr_1fr] lg:items-end">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#a3e635]">What we do</p>
            <h2 className="max-w-5xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl">
              Pick the service you need.
            </h2>
          </div>
        </div>

          <div>
            {services.map((service, index) => {
              const Icon = service.icon
              const reversed = index % 2 === 1

              return (
                <article
                  id={service.id}
                  key={service.id}
                  className="group border-t border-white/10"
                >
                  <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10 lg:py-28">
                    <div className={`relative min-h-[460px] overflow-hidden lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                      <img src={service.image} alt={service.eyebrow} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080b10]/70 via-transparent to-transparent" />
                      <div className="absolute bottom-6 left-6">
                        <p className="text-sm font-black uppercase tracking-[0.22em] text-white/62">{service.eyebrow}</p>
                        <p className="mt-1 text-7xl font-black leading-none text-white">{service.number}</p>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center lg:col-span-6">
                      <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full text-[#080b10]" style={{ backgroundColor: service.accent }}>
                        <Icon className="h-7 w-7" />
                      </span>
                      <h3 className="max-w-3xl text-4xl font-black leading-[0.98] tracking-tight text-white sm:text-5xl">{service.title}</h3>
                      <p className="mt-6 max-w-2xl text-base leading-8 text-white/58">{service.summary}</p>
                      <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
                        {service.chips.map((chip) => (
                          <span key={chip} className="flex items-center gap-2 text-sm font-bold text-white/72">
                            <Check className="h-4 w-4 flex-none" style={{ color: service.accent }} />
                            {chip}
                          </span>
                        ))}
                      </div>
                      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <a
                          href="#quote"
                          onClick={() => setSelectedService(service.id)}
                          className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-black text-[#080b10] transition hover:brightness-110"
                          style={{ backgroundColor: service.accent }}
                        >
                        Ask about this service
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        <a
                          href={`tel:${contact.phoneHref}`}
                          className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-5 text-sm font-black text-white transition hover:bg-white hover:text-[#080b10]"
                        >
                          Call now
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
      </section>

      <section id="why" className="border-y border-white/10 px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#075daa]">Why customers call us</p>
            <h2 className="mt-6 text-5xl font-black leading-[0.95] tracking-tight text-white">Straight answers. Fair prices. Work that gets done.</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/58">
              You do not have to guess who to call. Tell us what you need, where you are, and when you need it. We will respond with the next step.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {['Trained team', 'Many services in one place', 'Fast response', 'We care about the finish'].map((item) => (
              <div key={item} className="border-t border-white/14 pt-6">
                <ShieldCheck className="h-7 w-7 text-[#a3e635]" />
                <p className="mt-6 text-2xl font-black leading-tight">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-12 text-white lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#facc15]">Free quote</p>
            <h2 className="mt-5 text-5xl font-black leading-[0.95] tracking-tight">Tell us what you need.</h2>
            <div className="mt-10 space-y-4 text-white/72">
              <a href={`tel:${contact.phoneHref}`} className="flex items-center gap-3 font-bold hover:text-white">
                <Phone className="h-5 w-5 text-[#16a3ff]" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 font-bold hover:text-white">
                <Mail className="h-5 w-5 text-[#a3e635]" />
                {contact.email}
              </a>
              <p className="flex items-center gap-3 font-bold">
                <MapPin className="h-5 w-5 text-[#facc15]" />
                {contact.location}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="border-l border-white/10 pl-0 lg:pl-12">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-black text-white">
                Full name
                <input name="name" required className="h-13 border-b border-white/20 bg-transparent px-0 text-white outline-none transition placeholder:text-white/30 focus:border-[#16a3ff]" />
              </label>
              <label className="grid gap-2 text-sm font-black text-white">
                Phone number
                <input name="phone" required className="h-13 border-b border-white/20 bg-transparent px-0 text-white outline-none transition placeholder:text-white/30 focus:border-[#16a3ff]" />
              </label>
              <label className="grid gap-2 text-sm font-black text-white">
                Email
                <input name="email" type="email" required className="h-13 border-b border-white/20 bg-transparent px-0 text-white outline-none transition placeholder:text-white/30 focus:border-[#16a3ff]" />
              </label>
              <label className="grid gap-2 text-sm font-black text-white">
                Service
                <select
                  name="service"
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                  className="h-13 border-b border-white/20 bg-[#080b10] px-0 text-white outline-none transition focus:border-[#16a3ff]"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.eyebrow}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="mt-8 grid gap-2 text-sm font-black text-white">
              Message
              <textarea
                name="message"
                rows={5}
                className="resize-none border-b border-white/20 bg-transparent px-0 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[#16a3ff]"
                placeholder="Tell us your location, the service you need, and any details we should know."
              />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-5 inline-flex h-13 w-full items-center justify-center rounded-full bg-[#080b10] px-6 text-sm font-black text-white transition hover:bg-[#16a3ff] disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send request'}
            </button>
            {status === 'sent' && <p className="mt-4 rounded-2xl bg-lime-50 p-3 text-sm font-bold text-lime-800">Request sent. Ikeson25 will contact you soon.</p>}
            {status === 'error' && <p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-700">Something went wrong. Please call or WhatsApp us directly.</p>}
          </form>
        </div>
      </section>

      <footer id="contact" className="border-t border-white/10 px-5 py-10 text-white/70 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-bold">Ikeson25 Express Enterprise</p>
          <div className="flex flex-col gap-2 text-sm font-bold sm:flex-row sm:gap-5">
            <a href={`tel:${contact.phoneHref}`} className="hover:text-white">
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>
            <span>{contact.location}</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
