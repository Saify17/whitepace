import {
  LogoMark,
  HeroArt,
  ProjectArt,
  NetworkArt,
  ExtensionArt,
  CustomizeArt,
  DataArt,
  AppsArt,
} from './illustrations.jsx'

const NAVY = '#043873'

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="ml-2 inline h-5 w-5" fill="none" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Check({ dark = false }) {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={dark ? '#FFE492' : '#4F9CF9'} />
      <path d="m8 12.5 2.5 2.5L16 9.5" stroke={dark ? NAVY : '#fff'} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SectionHeading({ children, className = '' }) {
  return <h2 className={`text-[42px] leading-[1.15] font-bold tracking-tight text-[#212529] md:text-[56px] ${className}`}>{children}</h2>
}

function SectionText({ children, light = false }) {
  return <p className={`mt-6 text-[17px] leading-[1.7] md:text-lg ${light ? 'text-white/85' : 'text-[#4f4f4f]'}`}>{children}</p>
}

function BlueButton({ children, className = '' }) {
  return (
    <a
      href="#pricing"
      className={`inline-flex items-center justify-center rounded-lg bg-[#4F9CF9] px-8 py-4 text-[17px] font-medium text-white transition hover:bg-[#3d8bf0] ${className}`}
    >
      {children}
      <Arrow />
    </a>
  )
}

function Header() {
  return (
    <header className="bg-[#043873] text-white">
      <div className="mx-auto flex h-[92px] max-w-[1240px] items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2.5" aria-label="Whitepace home">
          <LogoMark className="h-8 w-8" />
          <span className="text-[26px] font-bold tracking-tight">whitepace</span>
        </a>
        <nav className="hidden items-center gap-10 text-[17px] font-medium lg:flex" aria-label="Main">
          <a href="#features" className="hover:text-[#FFE492]">Products</a>
          <a href="#work" className="hover:text-[#FFE492]">Solutions</a>
          <a href="#sponsors" className="hover:text-[#FFE492]">Resources</a>
          <a href="#pricing" className="hover:text-[#FFE492]">Pricing</a>
        </nav>
        <div className="flex items-center gap-5">
          <a href="#pricing" className="hidden rounded-lg bg-[#FFE492] px-7 py-3 text-[16px] font-medium text-[#043873] transition hover:bg-[#ffdf7d] sm:inline-block">
            Login
          </a>
          <a href="#pricing" className="inline-flex items-center rounded-lg bg-[#4F9CF9] px-6 py-3 text-[16px] font-medium text-white transition hover:bg-[#3d8bf0]">
            Try Whitepace free
            <Arrow />
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="bg-[#043873] text-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <h1 className="text-[48px] leading-[1.08] font-bold tracking-tight md:text-[64px]">
            Get More Done with <span className="hl">whitepace</span>
          </h1>
          <p className="mt-7 max-w-[540px] text-[17px] leading-[1.7] text-white/85 md:text-lg">
            Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks
          </p>
          <div className="mt-10">
            <BlueButton>Try Whitepace free</BlueButton>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}

function ProjectManagement() {
  return (
    <section id="features" className="bg-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <SectionHeading>
            Project <span className="hl">Management</span>
          </SectionHeading>
          <SectionText>
            Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile
            app and save them to a note.
          </SectionText>
          <div className="mt-10">
            <BlueButton>Get Started</BlueButton>
          </div>
        </div>
        <ProjectArt />
      </div>
    </section>
  )
}

function WorkTogether() {
  return (
    <section id="work" className="bg-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 pb-24 md:pb-32 lg:grid-cols-2">
        <NetworkArt />
        <div>
          <SectionHeading>
            Work <span className="hl">together</span>
          </SectionHeading>
          <SectionText>
            With whitepace, share your notes with your colleagues and collaborate on them. You can also publish a note to the internet and share the
            URL with others.
          </SectionText>
          <div className="mt-10">
            <BlueButton>Try it now</BlueButton>
          </div>
        </div>
      </div>
    </section>
  )
}

function Extension() {
  return (
    <section className="bg-[#043873] text-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <h2 className="text-[42px] leading-[1.15] font-bold tracking-tight md:text-[56px]">
            Use as <span className="hl">Extension</span>
          </h2>
          <SectionText light>
            Use the web clipper extension, available on Chrome and Firefox, to save web pages or take screenshots as notes.
          </SectionText>
          <div className="mt-10">
            <BlueButton>Let&rsquo;s Go</BlueButton>
          </div>
        </div>
        <ExtensionArt />
      </div>
    </section>
  )
}

function Customize() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-2">
        <CustomizeArt />
        <div>
          <SectionHeading>
            Customise it to your <span className="hl">needs</span>
          </SectionHeading>
          <SectionText>
            Customise the app with plugins, custom themes and multiple text editors (Rich Text or Markdown). Or create your own scripts and plugins
            using the Extension API.
          </SectionText>
          <div className="mt-10">
            <BlueButton>Let&rsquo;s Go</BlueButton>
          </div>
        </div>
      </div>
    </section>
  )
}

const PLAN_FEATURES = [
  'Sync unlimited devices',
  '10 GB monthly uploads',
  '200 MB max. note size',
  'Customize Home dashboard and access extra widgets',
  'Connect primary Google Calendar account',
  'Add due dates, reminders, and notifications to your tasks',
]

function PlanCard({ name, price, tagline, highlighted = false }) {
  return (
    <div
      className={`flex flex-col rounded-2xl border p-8 md:p-10 ${
        highlighted
          ? 'bg-[#043873] text-white shadow-2xl md:-my-6 md:py-14'
          : 'border-[#e5eefb] bg-white text-[#212529] shadow-[0_10px_40px_rgba(4,56,115,0.08)]'
      }`}
    >
      <h3 className="text-[24px] font-semibold">{name}</h3>
      <p className={`mt-5 text-[44px] leading-none font-bold ${highlighted ? 'text-white' : 'text-[#212529]'}`}>
        ${price}
      </p>
      <p className={`mt-4 text-[16px] leading-relaxed ${highlighted ? 'text-white/85' : 'text-[#4f4f4f]'}`}>{tagline}</p>
      <ul className="mt-7 flex flex-col gap-4">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[15px] leading-snug">
            <Check dark={highlighted} />
            <span className={highlighted ? 'text-white/90' : 'text-[#4f4f4f]'}>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-9">
        <a
          href="#"
          className={`inline-flex items-center justify-center rounded-lg px-8 py-3.5 text-[16px] font-medium transition ${
            highlighted ? 'bg-[#FFE492] text-[#043873] hover:bg-[#ffdf7d]' : 'bg-[#4F9CF9] text-white hover:bg-[#3d8bf0]'
          }`}
        >
          Get Started
        </a>
      </div>
    </div>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[860px] text-center">
          <SectionHeading>
            Choose Your <span className="hl">Plan</span>
          </SectionHeading>
          <SectionText>
            Whether you want to get organized, keep your personal life on track, or boost workplace productivity, whitepace has the plan for you.
          </SectionText>
        </div>
        <div className="mt-16 grid items-stretch gap-8 md:grid-cols-3 md:items-center">
          <PlanCard name="Free" price="0" tagline="Capture ideas and find them quickly" />
          <PlanCard name="Personal" price="11.99" tagline="Keep home and family on track" highlighted />
          <PlanCard name="Organization" price="49.99" tagline="Capture ideas and find them quickly" />
        </div>
      </div>
    </section>
  )
}

function Everywhere() {
  return (
    <section className="bg-[#043873] text-white">
      <div className="mx-auto max-w-[860px] px-6 py-24 text-center md:py-32">
        <h2 className="text-[42px] leading-[1.15] font-bold tracking-tight md:text-[56px]">
          Your work, everywhere <span className="hl">you are</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[700px] text-[17px] leading-[1.7] text-white/85 md:text-lg">
          Access your notes from your computer, phone or tablet by synchronising with various services, including whitepace, Dropbox and OneDrive.
        </p>
        <div className="mt-10">
          <BlueButton>Try Taskey</BlueButton>
        </div>
      </div>
    </section>
  )
}

function YourData() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <SectionHeading>
            100% your <span className="hl">data</span>
          </SectionHeading>
          <SectionText>
            The app is open source and your notes are saved to an open format, so you&rsquo;ll always have access to them. Uses End-To-End
            Encryption (E2EE) to secure your notes and ensure no-one but yourself can access them.
          </SectionText>
          <div className="mt-10">
            <BlueButton>Read more</BlueButton>
          </div>
        </div>
        <DataArt />
      </div>
    </section>
  )
}

function Sponsors() {
  const sponsors = [
    { name: 'Apple', style: 'font-semibold tracking-tight' },
    { name: 'Microsoft', style: 'font-semibold tracking-tight' },
    { name: 'Slack', style: 'font-bold' },
    { name: 'Google', style: 'font-medium tracking-tight' },
  ]
  return (
    <section id="sponsors" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-6 pb-24 md:pb-32">
        <h2 className="text-center text-[42px] leading-[1.15] font-bold tracking-tight text-[#212529] md:text-[56px]">
          Our <span className="hl">sponsors</span>
        </h2>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-20 gap-y-8 text-[34px] text-[#4f4f4f] md:text-[40px]">
          {sponsors.map((s) => (
            <span key={s.name} className={s.style}>
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function FavoriteApps() {
  return (
    <section className="bg-[#043873] text-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 py-24 md:py-32 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-[480px]">
          <AppsArt />
        </div>
        <div>
          <h2 className="text-[42px] leading-[1.15] font-bold tracking-tight md:text-[56px]">
            Work with Your Favorite Apps Using <span className="hl">whitepace</span>
          </h2>
          <SectionText light>
            Whitepace teams up with your favorite software. Integrate with over 1000+ apps with Zapier to have all the tools you need for your
            project success.
          </SectionText>
          <div className="mt-10">
            <BlueButton>Read more</BlueButton>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const cards = [
    { name: 'Oberon Shaw', role: 'MCH', title: 'Head of Talent Acquisition, North America', highlighted: false },
    { name: 'Oberon Shaw', role: 'MCH', title: 'Head of Skills Acquisition, North America', highlighted: true },
    { name: 'Oberon Shaw', role: 'MCH', title: 'Head of Knowledge Acquisition, North America', highlighted: false },
  ]
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1240px] px-6 py-24 md:py-32">
        <h2 className="text-center text-[42px] leading-[1.15] font-bold tracking-tight text-[#212529] md:text-[56px]">
          What Our Clients <span className="hl">Say</span>
        </h2>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {cards.map((c, i) => (
            <figure
              key={i}
              className={`rounded-2xl p-8 md:p-10 ${
                c.highlighted
                  ? 'bg-[#4F9CF9] text-white shadow-xl'
                  : 'bg-white text-[#212529] shadow-[0_10px_40px_rgba(4,56,115,0.10)]'
              }`}
            >
              <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
                <path
                  d="M10 38V26c0-8 5-14 12-16l2 4c-4 2-6 5-6 9h8v15H10zm22 0V26c0-8 5-14 12-16l2 4c-4 2-6 5-6 9h8v15H32z"
                  fill={c.highlighted ? '#ffffff' : '#4F9CF9'}
                />
              </svg>
              <blockquote className={`mt-6 text-[17px] leading-[1.7] ${c.highlighted ? 'text-white' : 'text-[#4f4f4f]'}`}>
                Whitepace is designed as a collaboration tool for businesses that is a full project management solution.
              </blockquote>
              <div className={`my-7 border-t ${c.highlighted ? 'border-white/30' : 'border-[#e5eefb]'}`} />
              <figcaption className="flex items-center gap-4">
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-[18px] font-bold ${
                    c.highlighted ? 'bg-white text-[#4F9CF9]' : 'bg-[#043873] text-white'
                  }`}
                >
                  OS
                </span>
                <span>
                  <span className="block text-[17px] font-semibold">{c.name}, {c.role}</span>
                  <span className={`block text-[14px] ${c.highlighted ? 'text-white/75' : 'text-[#4f4f4f]'}`}>{c.title}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function TryToday() {
  return (
    <section className="bg-[#043873] text-white">
      <div className="mx-auto max-w-[860px] px-6 py-20 text-center md:py-24">
        <h2 className="text-[42px] leading-[1.15] font-bold tracking-tight md:text-[56px]">
          Try Whitepace <span className="hl">today</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.7] text-white/85 md:text-lg">
          Get started for free.
          <br />
          Add your whole team as your needs grow.
        </p>
        <div className="mt-10">
          <BlueButton>Try Taskey free</BlueButton>
        </div>
        <p className="mt-8">
          <a href="#pricing" className="text-[17px] text-white underline decoration-white/50 underline-offset-4 hover:text-[#FFE492]">
            On a big team? Contact sales
          </a>
        </p>
      </div>
    </section>
  )
}

function Footer() {
  const col = (title, links) => (
    <div>
      <h3 className="text-[17px] font-semibold">{title}</h3>
      <ul className="mt-5 flex flex-col gap-3.5 text-[15px] text-white/75">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="hover:text-white">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <footer className="bg-[#043873] text-white">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 pt-16 pb-14 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <a href="#" className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-8" />
            <span className="text-[26px] font-bold tracking-tight">whitepace</span>
          </a>
          <p className="mt-5 max-w-[280px] text-[15px] leading-[1.7] text-white/75">
            whitepace was created for the new ways we live and work. We make a better workspace around the world
          </p>
        </div>
        {col('Product', ['Overview', 'Pricing', 'Customer stories'])}
        {col('Resources', ['Blog', 'Guides & tutorials', 'Help center'])}
        {col('Company', ['About us', 'Careers', 'Media kit'])}
        <div>
          <h3 className="text-[17px] font-semibold">Try It Today</h3>
          <p className="mt-5 text-[15px] leading-[1.7] text-white/75">Get started for free. Add your whole team as your needs grow.</p>
          <a
            href="#pricing"
            className="mt-6 inline-flex items-center rounded-lg bg-[#4F9CF9] px-7 py-3 text-[16px] font-medium text-white transition hover:bg-[#3d8bf0]"
          >
            Start today
            <Arrow />
          </a>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-5 px-6 py-6 text-[15px] text-white/75 md:flex-row">
          <div className="flex items-center gap-8">
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              English
            </span>
            <a href="#" className="hover:text-white">Terms &amp; privacy</a>
            <a href="#" className="hover:text-white">Security</a>
            <a href="#" className="hover:text-white">Status</a>
          </div>
          <p>&copy;2021 Whitepace LLC.</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main>
        <Hero />
        <ProjectManagement />
        <WorkTogether />
        <Extension />
        <Customize />
        <Pricing />
        <Everywhere />
        <YourData />
        <Sponsors />
        <FavoriteApps />
        <Testimonials />
        <TryToday />
      </main>
      <Footer />
    </div>
  )
}
