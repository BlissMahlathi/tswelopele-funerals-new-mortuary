import { useState } from 'react'
import type { FormEvent } from 'react'

const telephone = 'tel:+27791707529'
const phone = '079 170 7529'
const address = '2+, 1st Ave, Tzaneen, 0850'
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Tswelopele Funerals New Mortuary, ${address}, South Africa`)}`
const whatsapp = (message = 'Hello, I would like to speak with Tswelopele Funerals.') => `https://wa.me/27791707529?text=${encodeURIComponent(message)}`

const icons = {
  branch: <><path d="M5 21c6-2 11-7 14-17M10 18C5 17 3 13 4 9c4 1 7 4 7 8M14 14c-3-2-4-6-3-10 3 2 5 5 4 8M16 12c4 0 7-3 8-7-4 0-7 3-8 7M12 17c4 1 8 0 10-4-4-1-8 1-10 4"/></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2 16 16 0 0 0 16 16 2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z"/>,
  chat: <path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 21l1.9-5.1A8.5 8.5 0 1 1 21 11.5ZM8 12h8"/>,
  arrow: <path d="M3.5 12h16m-6-6 6 6-6 6"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  pin: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  heart: <path d="M20.5 5.5a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.7a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.7a4.8 4.8 0 0 0 0-6.8Z"/>,
  shield: <><path d="M12 22s7-3.3 7-10V5l-7-3-7 3v7c0 6.7 7 10 7 10Z"/><path d="M12 8v7m-3-3.5h6"/></>,
  candle: <><path d="M12 2c1 3 3 4.5 3 7a3 3 0 0 1-6 0c0-2 2-4 3-7ZM7 14h10v7H7zm-3 7h16"/></>,
  transport: <><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="6" cy="18" r="2" fill="var(--color-paper)"/><circle cx="18" cy="18" r="2" fill="var(--color-paper)"/></>,
  flower: <><path d="M12 22v-9m0 7c-.5-3-3-4-6-4 0 3 3 5 6 4Zm0-2c1-3 3-4 6-4 0 3-3 5-6 4Z"/><path d="M12 5c-2-6-7-2-5 1-5 1-3 7 1 6 0 4 7 4 7 0 5 1 7-5 2-6 2-3-3-7-5-1Z"/><circle cx="12" cy="9" r="1.5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  external: <path d="M7 17 17 7M7 7h10v10"/>,
}

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}

const navigation = [['Services', '#services'], ['Funeral Cover', '#cover'], ['Contact', '#contact']]
const serviceItems = [
  { icon: 'shield', title: 'Mortuary & Preservation', text: 'Respectful mortuary care and preservation, with your loved one treated with dignity at every step.' },
  { icon: 'candle', title: 'Funeral Arrangements', text: 'Help planning a meaningful farewell, from coordinating the service to taking care of the practical details.' },
  { icon: 'transport', title: 'Repatriation & Transport', text: 'Dignified transport and repatriation to help bring your loved one home.' },
  { icon: 'flower', title: 'Tombstones & Catering', text: 'Guidance with memorial tombstones and catering arrangements for family and guests.' },
] as const
const planItems = [
  { title: 'Individual', price: '90', description: 'For one person planning ahead.', benefits: ['Cover for one named member', 'Funeral arrangement support', 'Guidance on the claims process'] },
  { title: 'Family', price: '160', description: 'For you and your immediate family.', benefits: ['Cover options for partners and children', 'Funeral arrangement support', 'Guidance on the claims process'], featured: true },
  { title: 'Extended Family', price: '260', description: 'For families who want to include more relatives.', benefits: ['Options for eligible extended relatives', 'Funeral arrangement support', 'Guidance on the claims process'] },
]

const wrap = 'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-5 py-2.5 text-center text-sm font-semibold transition-colors'
const goldButton = `${button} bg-gold text-night hover:bg-[#dfbc82]`
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.19em]'
const field = 'min-h-12 w-full rounded-sm border border-[#cfc8ba] bg-[#fffdf9] px-3 py-2 text-ink placeholder:text-muted'

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#home" className={`flex min-h-11 w-fit items-center gap-2 sm:gap-3 ${footer ? 'text-white' : 'text-ink'}`} aria-label="Tswelopele Funerals New Mortuary, home">
    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full border sm:size-11 ${footer ? 'border-gold/60 text-gold' : 'border-[#ae884e] text-[#87632e]'}`}><Icon name="branch" size={21} /></span>
    <span><span className="block font-heading text-[17px] leading-[1.05] sm:text-[23px]">Tswelopele Funerals</span><span className={`mt-1 block text-xs font-semibold uppercase tracking-[0.09em] sm:tracking-[0.2em] ${footer ? 'text-gold' : 'text-bronze'}`}>New Mortuary</span></span>
  </a>
}

function SectionTitle({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="mx-auto max-w-[670px] text-center">
    <p className={`${eyebrow} text-bronze`}>{label}</p>
    <h2 className="mt-3 font-heading text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] tracking-[-0.035em] text-ink">{title}</h2>
    <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-7 text-muted">{description}</p>
  </div>
}

function ContactOptions() {
  return <details className="group relative shrink-0" onKeyDown={event => {
    if (event.key === 'Escape' && event.currentTarget.open) {
      event.currentTarget.open = false
      event.currentTarget.querySelector('summary')?.focus()
    }
  }}>
    <summary className={`${goldButton} cursor-pointer list-none gap-2 px-3 sm:px-5 [&::-webkit-details-marker]:hidden`}>
      <span className="hidden sm:inline"><Icon name="phone" size={16} /></span> <span>Call / WhatsApp</span>
    </summary>
    <div className="absolute right-0 top-[calc(100%+0.5rem)] z-30 w-52 rounded-sm border border-line bg-paper p-1.5 text-ink shadow-lg">
      <a className="flex min-h-11 items-center gap-2.5 px-3 text-sm hover:bg-sand" href={telephone}><Icon name="phone" size={17} /> Call {phone}</a>
      <a className="flex min-h-11 items-center gap-2.5 px-3 text-sm hover:bg-sand" href={whatsapp()} target="_blank" rel="noreferrer"><Icon name="chat" size={17} /> Open WhatsApp</a>
    </div>
  </details>
}

function LocationCard() {
  return <div className="overflow-hidden rounded-sm border border-line bg-paper">
    <div className="relative h-48 overflow-hidden bg-[#e8e7d8]">
      <svg aria-hidden="true" viewBox="0 0 560 220" preserveAspectRatio="xMidYMid slice" className="absolute size-full">
        <rect width="560" height="220" fill="#eae8db" />
        <path d="M0 0h146L88 100 0 125ZM445 0h115v103l-63-15-71-58ZM560 154v66H387l44-53 49 17Z" fill="#d9dfcb" />
        <path d="M496-20c-29 43-14 72 20 102s25 62-23 92c-22 15-35 36-39 66" fill="none" stroke="#cadbd9" strokeWidth="15" />
        <g fill="none" stroke="#fcfaf4" strokeWidth="7">
          <path d="m-40 40 643 133M-30 99l565 116M60-30l544 115M-20 154l329 72M144-30l-52 276M211-30l-53 276M279-30l-53 276M345-30l-54 276M410-30l-52 276" />
          <path d="M2 206C124 170 238 120 335 95S492 70 577 67" stroke="#d9ccb0" strokeWidth="13" />
          <path d="M2 206C124 170 238 120 335 95S492 70 577 67" stroke="#fff9ec" strokeWidth="8" />
        </g>
      </svg>
      <span className="absolute left-1/2 top-[42%] grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-night text-gold ring-4 ring-white"><Icon name="pin" size={24} /></span>
      <span className="absolute left-1/2 top-[58%] -translate-x-1/2 rounded-sm bg-paper px-3 py-1 text-center text-sm font-semibold text-ink shadow-sm">Tswelopele Funerals</span>
      <span className="absolute bottom-2 right-2 bg-paper px-1.5 text-xs text-ink">Illustrative map</span>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2.5">
      <span className="text-sm font-medium text-ink">{address}</span>
      <a href={directions} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-bronze hover:underline">Get directions <Icon name="external" size={16} /></a>
    </div>
  </div>
}

function CallbackForm() {
  const [draft, setDraft] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const note = String(data.get('message') ?? '').trim()
    setDraft(whatsapp(`Hello Tswelopele Funerals, please call me back.\nName: ${data.get('name')}\nPhone: ${data.get('phone')}${note ? `\nEnquiry: ${note}` : ''}`))
  }
  return <form onSubmit={submit} onChange={() => draft && setDraft('')} className="rounded-sm border border-line bg-[#faf7f0] p-5 sm:p-8">
    <h3 className="font-heading text-[30px] tracking-[-0.02em] text-ink">Request a callback</h3>
    <p className="mb-6 mt-1 text-sm leading-6 text-muted">Prepare an enquiry to send to our team on WhatsApp. Nothing is sent until you send it there.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-semibold">Full name<input className={field} name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Phone number<input className={field} name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="Your phone number" /></label>
    </div>
    <label className="mt-4 grid gap-1.5 text-sm font-semibold">How can we help? <span className="sr-only">(optional)</span><textarea className={`${field} min-h-28 resize-y`} name="message" maxLength={600} placeholder="Tell us a little about your enquiry (optional)" /></label>
    <button className={`${goldButton} mt-5 w-full sm:w-auto`} type="submit"><Icon name="chat" size={18} /> Prepare WhatsApp enquiry</button>
    <div aria-live="polite">{draft && <p className="mt-3 text-sm text-muted">Your enquiry is ready. <a className="inline-flex min-h-11 items-center font-semibold text-bronze underline underline-offset-4" href={draft} target="_blank" rel="noreferrer">Open in WhatsApp to send <Icon name="external" size={16} /></a></p>}</div>
  </form>
}

export default function App() {
  const [imageFailed, setImageFailed] = useState(false)
  return <div id="home">
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className={`${wrap} grid min-h-[78px] grid-cols-[1fr_auto] items-center gap-x-2 py-3 md:grid-cols-[1fr_auto_1fr] md:gap-x-7 md:py-0`}>
        <Brand />
        <nav aria-label="Main navigation" className="col-span-2 row-start-2 flex flex-wrap items-center justify-center gap-x-7 md:col-span-1 md:row-auto md:gap-x-8">
          {navigation.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-medium text-ink decoration-bronze underline-offset-4 hover:underline">{label}</a>)}
        </nav>
        <div className="col-start-2 row-start-1 justify-self-end md:col-start-3"><ContactOptions /></div>
      </div>
    </header>
    <main>
      <section aria-labelledby="hero-title" className="relative isolate flex min-h-[550px] items-center overflow-hidden bg-night text-white lg:min-h-[564px]">
        {!imageFailed && <>
          <img src="/tzaneen-valley.webp" alt="" fetchPriority="high" onError={() => setImageFailed(true)} className="absolute inset-0 -z-20 size-full object-cover object-[65%_54%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,28,38,0.97)_0%,rgba(16,28,38,0.91)_25%,rgba(16,28,38,0.68)_50%,rgba(16,28,38,0.13)_100%)] max-sm:bg-[linear-gradient(90deg,rgba(16,28,38,0.95),rgba(16,28,38,0.70))]" />
        </>}
        <div className={`${wrap} py-18 sm:py-24`}>
          <p className={`${eyebrow} flex items-center gap-3 text-[#e4c28a]`}><span className="h-px w-7 bg-gold" /> Tzaneen, Limpopo</p>
          <h1 id="hero-title" className="mt-5 max-w-[660px] font-heading text-[clamp(2.65rem,6vw,5.05rem)] leading-[1.02] tracking-[-0.04em] text-[#fffbf3]">Dignified Care &amp;<br className="hidden sm:block" /> Support When It<br className="hidden sm:block" /> Matters Most</h1>
          <p className="mt-6 max-w-[445px] text-base leading-7 text-[#f2ede4]">Compassionate funeral and mortuary services for families across Tzaneen and Greater Tzaneen. We’re here to guide you through the next steps.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsapp('Hello, I need assistance with funeral or mortuary services.')} target="_blank" rel="noreferrer" className={goldButton}><Icon name="chat" size={18} /> 24/7 WhatsApp Assistance</a>
            <a href="#cover" className={`${button} border border-[#e8dece] bg-night/40 text-white hover:bg-night`}>View Funeral Plans <Icon name="arrow" size={17} /></a>
          </div>
        </div>
      </section>

      <div className="border-b border-line bg-sand">
        <ul className={`${wrap} grid grid-cols-1 divide-y divide-line py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-4`}>
          {([{ icon: 'clock', text: 'Available 24 hours, 7 days a week' }, { icon: 'pin', text: 'Serving Greater Tzaneen' }, { icon: 'heart', text: 'Respectful, personal care' }] as const).map(item =>
            <li key={item.icon} className="flex min-h-10 items-center justify-center gap-2.5 px-2 py-2 text-center text-sm font-medium text-ink"><span className="text-bronze"><Icon name={item.icon} size={19} /></span>{item.text}</li>
          )}
        </ul>
      </div>

      <section id="services" className="scroll-mt-36 bg-paper py-18 lg:py-23">
        <div className={wrap}>
          <SectionTitle label="Our services" title="Here for you at every step" description="From the first call to the final farewell, we help you make arrangements with care and clarity." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceItems.map(service => <article key={service.title} className="rounded-sm border border-line bg-[#fcfaf5] p-6">
              <div className="grid size-12 place-items-center rounded-full bg-[#eee5d4] text-bronze"><Icon name={service.icon} size={24} /></div>
              <h3 className="mt-5 font-heading text-[23px] leading-tight tracking-[-0.02em] text-ink">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{service.text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="cover" className="scroll-mt-36 border-y border-line bg-sand py-18 lg:py-23">
        <div className={wrap}>
          <SectionTitle label="Funeral cover" title="Plan ahead with peace of mind" description="Compare cover options for yourself and the people you care about. We can explain what’s included and confirm your monthly premium." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {planItems.map(plan => <article key={plan.title} className={`flex flex-col rounded-sm border p-6 lg:p-8 ${plan.featured ? 'border-night bg-night text-white' : 'border-line bg-paper text-ink'}`}>
              <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.15em] ${plan.featured ? 'text-gold' : 'text-bronze'}`}>{plan.featured ? 'Immediate family' : 'Cover option'}</p>
              <h3 className="font-heading text-[31px] tracking-[-0.025em]">{plan.title}</h3>
              <p className={`mt-2 text-sm leading-6 ${plan.featured ? 'text-[#eee6d9]' : 'text-muted'}`}>{plan.description}</p>
              <div className={`mt-5 border-b pb-5 ${plan.featured ? 'border-[#637079]' : 'border-line'}`}>
                <div><span className="font-heading text-[43px] leading-none">R{plan.price}</span><span className="ml-1 text-sm"> / month</span></div>
                <p className={`mt-1.5 text-sm ${plan.featured ? 'text-[#eee6d9]' : 'text-muted'}`}>Illustrative price · ZAR</p>
              </div>
              <ul className="mb-7 mt-5 grid gap-2.5">
                {plan.benefits.map(benefit => <li key={benefit} className="flex items-start gap-2.5 text-sm leading-6"><span className={`mt-1 ${plan.featured ? 'text-gold' : 'text-bronze'}`}><Icon name="check" size={16} /></span>{benefit}</li>)}
              </ul>
              <a className={`${plan.featured ? goldButton : `${button} border border-[#977645] text-ink hover:bg-sand`} mt-auto px-2.5`} href={whatsapp(`Hello, please send me a quote and the terms for ${plan.title} funeral cover.`)} target="_blank" rel="noreferrer"><Icon name="chat" size={17} /> Request Cover on WhatsApp</a>
            </article>)}
          </div>
          <p className="mx-auto mt-6 max-w-[650px] text-center text-sm leading-6 text-muted">Prices and benefits shown are examples, not a quote. Ask us to confirm eligibility, waiting periods, benefits, and premiums before applying.</p>
        </div>
      </section>

      <section id="contact" className="scroll-mt-36 bg-paper py-18 lg:py-23">
        <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <p className={`${eyebrow} text-bronze`}>Contact &amp; location</p>
            <h2 className="mt-3 font-heading text-[clamp(2.3rem,4vw,3.35rem)] leading-[1.08] tracking-[-0.035em] text-ink">We’re here to help</h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-7 text-muted">For immediate assistance or help planning ahead, call or send us a WhatsApp message any time.</p>
            <div className="my-5 flex flex-wrap items-center gap-x-5 gap-y-1">
              <a href={telephone} className="inline-flex min-h-11 items-center gap-2.5 font-semibold text-ink hover:underline"><span className="text-bronze"><Icon name="phone" size={18} /></span>{phone}</a>
              <a href={whatsapp()} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-bronze hover:underline">Message on WhatsApp <Icon name="external" size={16} /></a>
            </div>
            <LocationCard />
          </div>
          <CallbackForm />
        </div>
      </section>
    </main>
    <footer className="bg-night text-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-7`}>
        <Brand footer />
        <p className="text-sm text-[#e6dfd1]">Tzaneen, Limpopo, South Africa</p>
        <a href={telephone} className="inline-flex min-h-11 items-center gap-2 text-sm text-[#f1d4a6] hover:underline"><Icon name="phone" size={16} />{phone}</a>
      </div>
    </footer>
  </div>
}
