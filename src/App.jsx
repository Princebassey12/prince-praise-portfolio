import { useEffect, useRef, useState } from 'react'
import princePicture from './assets/prince.jpg'
import logo from './assets/logo.jpg'
import { FaGithub, FaXTwitter, FaInstagram, FaFacebookF, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'

/* ---------- EDIT YOUR DETAILS HERE ---------- */
const LOCATION = 'Kano, Nigeria'
const EMAIL = 'princepraise158@gmail.com'
const PHONE_DISPLAY = '+234 810 634 1823'
const PHONE_LINK = 'tel:+2348106341823'
const WHATSAPP = 'https://wa.me/2348106341823'
const GITHUB = 'https://github.com/Princebassey12'
const PALMPAY_URL = 'https://palmpay-wrapped.vercel.app/'

/* Replace each link below with the link to YOUR own profile */
const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Princebassey12', Icon: FaGithub },
  { label: 'X (Twitter)', href: 'https://x.com/princep94635474', Icon: FaXTwitter },
  { label: 'Instagram', href: 'https://www.instagram.com/prince907486', Icon: FaInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1CX1HxadDV/', Icon: FaFacebookF },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prince-praise-860897312', Icon: FaLinkedinIn },
  { label: 'WhatsApp', href: WHATSAPP, Icon: FaWhatsapp },
]

const NAV = [
  ['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Process', '#process'],
  ['Work', '#work'], ['Experience', '#experience'], ['Certification', '#certification'], ['Contact', '#contact'],
]

const LEAD =
  'I turn big ideas into software people can trust, systems that work smart, and data that speaks clearly.'

/* Your work history and education. Copy one block per entry. */
const SUMMARY = 'Results-driven HR Officer, Data Analyst and Web Developer with experience in managing structured employee data, delivering data-driven insights and building backend systems. Strong background in data accuracy, reporting, validation and operational decision support, with a scientific foundation in Sociology.'

const EXPERIENCE = [
  { period: '2024 — Present', role: 'Human Resource Officer', org: 'GHADCO Nigeria', tag: 'Nigeria', points: ['Managing structured employee data and reporting', 'Ensuring data accuracy and supporting operational decisions'] },
  { period: '2024 — 2025', role: 'Data Analyst & Web Developer', org: 'Freelance', tag: 'Remote', points: ['Delivered data-driven insights and analytics solutions', 'Developed backend systems using Django and FastAPI'] },
  { period: '2018 — 2023', role: 'B.Sc. Sociology', org: 'Federal University Dutsinma', tag: 'Education', points: ['Scientific training in research, experimentation and analysis that shapes my approach to questioning data and testing assumptions'] },
]

const CORE_SKILLS = ['Data Analysis & Reporting', 'HR Data Management', 'Data Validation & Auditing', 'Django & FastAPI (Backend Development)', 'Data Accuracy & Operational Support']

/* Add your real certificates here. To show a picture, save it in src/assets, import it at the top
   (import cert1 from './assets/cert1.jpg') and put image: cert1. Example entry:
   { title: 'Certificate name', issuer: 'Who gave it', date: 'Nov 2026', image: cert1, link: 'https://link' }, */

const CERTS = [
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE · HP Foundation',
    date: 'Nov 2026',
    image: '/certs/cert2.jpg',
    link: '/certs/cert2.jpg'
  },
  {
    title: 'Artificial Intelligence: From Zero to Advanced Use',
    issuer: 'Cursa',
    date: 'Nov 2026',
    image: '/certs/cert1.jpg',
    link: '/certs/cert1.jpg'
  },
]


/* Pictures for the What I do section: put your own screenshots in public/services/ with these names
   (web.jpg, mobile.jpg, data.jpg, python.jpg, seo.jpg, entry.jpg). Any picture that is missing falls back to a drawing. */
const SERVICES = [
  { kind: 'web', image: '/services/web.jpg', t: 'Websites and web apps', p: 'Fast, responsive sites and small web apps, built from your content and your goals.', tags: ['React', 'Vite', 'JavaScript', 'HTML and CSS'] },
  { kind: 'mobile', image: '/services/mobile.jpg', t: 'Mobile app development', p: 'Mobile-friendly apps that work on small screens first.', tags: ['Cross-platform', 'Mobile-first UI'] },
  { kind: 'data', image: '/services/data.jpg', t: 'Data analysis', p: 'Cleaning and organising data, then reading it for patterns you can act on.', tags: ['Cleaning', 'Analysis', 'Reporting'] },
  { kind: 'py', image: '/services/python.jpg', t: 'Python', p: 'Scripts that remove repetitive work and process data for you.', tags: ['Automation', 'Data scripts'] },
  { kind: 'seo', image: '/services/seo.jpg', t: 'Digital marketing and SEO', p: 'Helping the right people find your site, with better structure and clearer content.', tags: ['SEO', 'Content', 'Digital marketing'] },
  { kind: 'entry', image: '/services/entry.jpg', t: 'Data entry', p: 'Careful, accurate records, organised so you can find things later.', tags: ['Accuracy', 'Organisation'] },
]

const STATS = [
  [6, 'Skill areas', 'Web, mobile, data, Python, SEO and digital marketing.'],
  [3, 'Projects', 'Web, data and software projects, with more on the way.'],
  [2, 'Live sites', 'Running online on Vercel.'],
] // edit these numbers and lines

/* ---------- ABOUT SECTION: edit these in your own words ---------- */
const EDUCATION = 'B.Sc. Sociology, Federal University Dutsinma'
const BACKGROUND = 'I am a software developer and data analyst based in Kano, Nigeria. My academic background in Sociology at Federal University Dutsinma has given me a strong understanding of human behaviour, social patterns and the importance of evidence in decision-making. I apply this perspective to technology, creating digital solutions and exploring data to uncover meaningful insights. My interests span full-stack development, artificial intelligence and business intelligence, with experience in Python, JavaScript, SQL, React, Django, FastAPI and Power BI.'
const PHILOSOPHY = 'Technology should solve real problems and make everyday tasks easier. I believe in understanding the needs of users, examining the available data and developing solutions that are practical, reliable and easy to use. My goal is to combine analytical thinking with creative software development to deliver work that creates lasting value.'
const DETAILS = [
  ['Based in', LOCATION],
  ['Academic background', EDUCATION],
  ['Area of expertise', 'Software development, data analytics, artificial intelligence and web development'],
  ['Technical toolkit', 'Python · JavaScript · SQL · React · Django · FastAPI · Power BI · Excel'],
]
const WHY = 'I combine analytical thinking with creative software development to build practical, reliable solutions that are easy to use and create lasting value.'

const PROJECTS = [
  { name: 'PalmPay Wrapped', stack: 'React and Vite', desc: 'A summary of a person’s PalmPay transactions.', tags: ['React', 'Vite'], link: PALMPAY_URL, cta: 'Open live project ↗', note: '' },
  { name: 'Chiamo Order', stack: 'Business application', desc: 'A business ordering application project.', tags: ['Web app'], link: '', cta: '', note: 'Live link coming soon.' },
  { name: 'This portfolio', stack: 'React and Vite', desc: 'An interactive portfolio built with React and Vite.', tags: ['React', 'Vite'], link: '', cta: '', note: 'You’re looking at it right now.' },
]

const STEPS = [
  ['1', 'Listen', 'I learn your goals, your users and your limits before I write any code.'],
  ['2', 'Plan', 'I sketch the pages, the features and a timeline we both agree on.'],
  ['3', 'Build', 'I build in small pieces and show you progress as it comes together.'],
  ['4', 'Deliver', 'I launch it, check it works on real devices and stay available for fixes.'],
]

const HL = ['software', 'trust', 'systems', 'smart', 'data', 'clearly']

const BAND = 'Turning ideas into useful digital products'

const MARQUEE = ['Web development', 'Data analysis', 'Python', 'Mobile app development', 'Software development']

const CODE = `import pandas as pd

df = pd.read_csv("sales.csv")
df = df.dropna()
print(df.describe())`

function Socials() {
  return (
    <div className="soc">
      {SOCIALS.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon /></a>
      ))}
    </div>
  )
}

function Visual({ s }) {
  const [bad, setBad] = useState(false)
  if (s.image && !bad) return <img className="svimg" src={s.image} alt={`${s.t} example`} onError={() => setBad(true)} />
  return <Mock kind={s.kind} />
}

function Mock({ kind }) {
  if (kind === 'web') return <div className="mk mk-web"><div className="dots"><i /><i /><i /></div><div className="hb" /><div className="l1" /><div className="l2" /><div className="g3"><i /><i /><i /></div></div>
  if (kind === 'mobile') return <div className="mk mk-mob"><div className="ph"><div className="nt" /><div className="b1" /><div className="b2" /><div className="b3" /></div></div>
  if (kind === 'data') return <div className="mk mk-data">{[40, 70, 52, 90, 64, 100].map((h, i) => <i key={i} style={{ height: h + '%', animationDelay: i * 0.07 + 's' }} />)}</div>
  if (kind === 'py') return <pre className="mk mk-py">{CODE}</pre>
  if (kind === 'seo') return <div className="mk mk-seo"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><polyline points="2,54 20,44 38,48 58,26 78,30 98,6" /></svg></div>
  return <div className="mk mk-entry">{Array.from({ length: 18 }).map((_, i) => <i key={i} style={{ animationDelay: i * 0.03 + 's' }} />)}</div>
}

function CountUp({ to }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1200)
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <b ref={ref}>{v}</b>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(0)
  const [time, setTime] = useState('')
  const [lit, setLit] = useState(0)
  const [copied, setCopied] = useState(false)
  const [openProj, setOpenProj] = useState(0)
  const [allCerts, setAllCerts] = useState(false)
  const [step, setStep] = useState(-1)
  const [litB, setLitB] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const leadRef = useRef(null)
  const stepsRef = useRef(null)
  const barRef = useRef(null)
  const showRef = useRef(null)
  const bandRef = useRef(null)
  const tlRef = useRef(null)
  const words = LEAD.split(' ')
  const bandWords = BAND.split(' ')

  /* live clock (Nigeria time) */
  useEffect(() => {
    const tick = () =>
      setTime(new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Africa/Lagos' }).format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  /* scroll effects: progress bar, word reveals, services showcase, process rows, timeline line */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const run = () => {
      raf = 0
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      if (leadRef.current) {
        const r = leadRef.current.getBoundingClientRect()
        const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
        setLit(Math.round(p * words.length))
      }
      if (showRef.current && showRef.current.offsetHeight) {
        const r = showRef.current.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)))
        showRef.current.style.setProperty('--s', reduce ? 1 : Math.min(1, p / 0.18))
        setActive(Math.min(SERVICES.length - 1, Math.floor(Math.max(0, (p - 0.18) / 0.82) * SERVICES.length)))
      }
      if (stepsRef.current) {
        let a = -1
        Array.from(stepsRef.current.children).forEach((k, i) => { if (k.getBoundingClientRect().top < vh * 0.55) a = i })
        setStep(reduce ? -1 : a)
      }
      if (bandRef.current) {
        const r = bandRef.current.getBoundingClientRect()
        const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.2)))
        setLitB(Math.round(p * bandWords.length))
      }
      if (tlRef.current) {
        const r = tlRef.current.getBoundingClientRect()
        tlRef.current.style.setProperty('--p', reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.8 - r.top) / r.height)))
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [words.length, bandWords.length])

  /* intro screen */
  useEffect(() => {
    const id = setTimeout(() => setLoaded(true), 1400)
    return () => clearTimeout(id)
  }, [])

  /* items fade in and sharpen as they scroll into view */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rv:not(.in)'))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) }
      })
    }, { threshold: 0.15 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [allCerts])

  /* close the menu with Escape */
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const shownCerts = allCerts ? CERTS : CERTS.slice(0, 4)

  return (
    <>
      <div className="bar" ref={barRef} />
      <div className={`pre${loaded ? ' done' : ''}`} aria-hidden="true"><span>Prince Praise</span></div>

      <header>
        <div className="wrap">
          <a className="brand" href="#home">
            <img className="mark" src={logo} alt="Mr. Royal logo" />
            <span className="loc"><small>Based in</small>{LOCATION}</span>
          </a>
          <span className="clock" aria-hidden="true">Local time {time}</span>
          <button className={`burger${menu ? ' on' : ''}`} aria-label="Menu" aria-expanded={menu} aria-controls="drop" onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      {menu && <button className="scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setMenu(false)} />}
      <nav className={`drop${menu ? ' open' : ''}`} id="drop" aria-label="Main">
        {NAV.map(([l, h], i) => (
          <a key={h} href={h} style={{ '--i': i }} onClick={() => setMenu(false)}>{l}</a>
        ))}
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" style={{ '--i': NAV.length }} onClick={() => setMenu(false)}>
          GitHub <span>↗</span>
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="lt" aria-hidden="true"><small>Local time</small><b>{time}</b></div>
          <div className="photo">
            <img src={princePicture} alt="Portrait of Prince Praise" />
          </div>
          <div className="wrap hero-in">
            <h1 className="name">
              <span className="ln"><span>Prince</span></span>
              <span className="ln"><span>Praise</span></span>
            </h1>
            <div className="side">
              <p className="lab">Services</p>
              <ul className="svc">
                <li>Websites and web apps</li><li>Mobile app development</li><li>Data analysis</li><li>Python</li><li>Software development</li><li>Book writer</li><li>Musician</li>
              </ul>
            </div>
            <div className="foot">
              <p className="tag">MR.ROYAL — An Experienced Software Developer &amp; Competent Data Analyst</p>
              <Socials />
              <a className="cta" href="#contact">Start a project <i>→</i></a>
            </div>
          </div>
        </section>

        <div className="mq" aria-hidden="true">
          <div>{[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i}>{m}</span>)}</div>
        </div>

        <section className="dark about" id="about">
          <div className="wrap">
            <span className="pill2">About me</span>
            <p className="lead" ref={leadRef}>
              {words.map((w, i) => (
                <span key={i}><span className={`w${i < lit ? ' on' : ''}${HL.includes(w.toLowerCase().replace(/[^a-z]/g, '')) ? ' hl' : ''}`}>{w}</span>{' '}</span>
              ))}
            </p>
            <div className="abt">
              <div className="abt-text rv">
                <img className="abt-photo" src={princePicture} alt="Portrait of Prince Praise" />
                <h3>Background</h3>
                <p>{BACKGROUND}</p>
                <h3>Philosophy</h3>
                <p>{PHILOSOPHY}</p>
              </div>
              <dl className="abt-list rv">
                {DETAILS.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="svcsec" id="services">
          <div className="show" ref={showRef} style={{ '--n': SERVICES.length }}>
          <div className="stick">
            <h2 className="split"><span>What</span><span>I do</span></h2>
            <div className="card"><Visual key={active} s={SERVICES[active]} /></div>
            <div className="wrap info">
              <p className="intro">Six areas I work in. Keep scrolling to go through them.</p>
              <div className="now" key={active}>
                <h3>{SERVICES[active].t}</h3>
                <p>{SERVICES[active].p}</p>
                <div className="t">{SERVICES[active].tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="pg">{SERVICES.map((s, i) => <i key={s.t} className={i === active ? 'on' : ''} />)}</div>
              </div>
            </div>
          </div>
          </div>
          <div className="stackm wrap">
            <div className="head"><h2>What I do</h2><p>Six areas I work in, and what I do in each.</p></div>
            {SERVICES.map((s, i) => (
              <article className="scard rv" key={s.t}>
                <div className="sviz"><Visual s={s} /></div>
                <span className="sn">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
                <div className="chips">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="dark" id="process">
          <div className="wrap">
            <div className="head"><h2>How I work</h2><p>A simple process so you always know what happens next.</p></div>
            <div className="steps" ref={stepsRef}>
              {STEPS.map(([n, t, p], i) => <div key={n} className={`stp${step === i ? ' on' : ''}`}><b>{n}</b><h3>{t}</h3><p>{p}</p></div>)}
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="head"><h2>Selected work</h2><p>Selected projects across web, data and software. More are on the way.</p></div>
            <ul className="proj">
              {PROJECTS.map((p, i) => (
                <li key={p.name} className={`rv${openProj === i ? ' open' : ''}`}>
                  <div className="pj">
                    <span className="no">{String(i + 1).padStart(2, '0')}</span>
                    <div><h3>{p.name}</h3><small>{p.stack}</small><p>{p.desc}</p></div>
                    <button className="plus" aria-expanded={openProj === i} aria-label={`Details for ${p.name}`} onClick={() => setOpenProj(openProj === i ? -1 : i)}><i /></button>
                  </div>
                  <div className="pdet">
                    <div>
                      <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                      {p.link
                        ? <a className="btn" href={p.link} target="_blank" rel="noopener noreferrer">{p.cta}</a>
                        : <span className="note">{p.note}</span>}
                    </div>
                  </div>
                </li>
              ))}
              <li className="last">
                <div className="pj soon">
                  <span className="no">04</span>
                  <div><h3>Next project</h3><small>In progress</small><p>Currently building. Check back soon.</p></div>
                  <span />
                </div>
              </li>
            </ul>
            <div className="center"><a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">More on GitHub ↗</a></div>
          </div>
        </section>

        <section className="whyme" id="why">
          <div className="wrap">
            <span className="pill2">Why choose me</span>
            <p className="whytxt rv">{WHY}</p>
            <div className="stats">
              {STATS.map(([n, l, d]) => <div key={l} className="card2 rv"><CountUp to={n} /><h4>{l}</h4><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <section className="band" aria-label="Statement">
          <div className="wrap">
            <p className="bandtxt" ref={bandRef}>
              {bandWords.map((w, i) => <span key={i} className={i < litB ? 'on' : ''}>{w} </span>)}
            </p>
          </div>
        </section>

        <section className="dark" id="experience">
          <div className="wrap">
            <div className="head"><div><span className="pill2">My experience</span><h2>Experience</h2></div><p>Where I’ve worked and studied.</p></div>
            <h3 className="skh">Professional summary</h3>
            <p className="sum rv">{SUMMARY}</p>
            <h3 className="skh">Work experience and education</h3>
            <ul className="tl" ref={tlRef}>
              {EXPERIENCE.map((e) => (
                <li key={e.role} className="rv">
                  <span className="when">{e.period}</span>
                  <h3>{e.role}</h3>
                  <small>{e.org}</small>
                  {e.tag && <div className="chips lt"><span>{e.tag}</span></div>}
                  {e.points.map((p) => <p className="pt" key={p}>{p}</p>)}
                </li>
              ))}
            </ul>
            <h3 className="skh">Core skills</h3>
            <div className="chips skills rv">{CORE_SKILLS.map((k) => <span key={k}>{k}</span>)}</div>
          </div>
        </section>

        <section id="certification">
          <div className="wrap">
            <div className="head"><div><span className="pill2">Credentials</span><h2>Certification</h2></div><p>Courses and certificates I’ve completed.</p></div>
            {CERTS.length ? (
              <>
                <ul className="certs">
                  {shownCerts.map((c) => (
                    <li key={c.title} className="rv">
                      <div className="cimg">
                        {c.image && <img src={c.image} alt={`${c.title} certificate`} />}
                        {c.link && <a className="view" href={c.link} target="_blank" rel="noopener noreferrer">View</a>}
                      </div>
                      <small>{c.issuer}</small>
                      <h3>{c.title}</h3>
                      <span>{c.date}</span>
                    </li>
                  ))}
                </ul>
                {CERTS.length > 4 && (
                  <div className="center"><button className="btn" type="button" onClick={() => setAllCerts(!allCerts)}>{allCerts ? 'Show fewer' : 'View all certifications'}</button></div>
                )}
              </>
            ) : (
              <p className="empty">Certificates will appear here as I earn them.</p>
            )}
          </div>
        </section>

        <section className="dark ctasec" aria-label="Work together">
          <div className="wrap">
            <div className="ccard rv">
              <span className="pill">Let’s work together</span>
              <h2>Let’s bring <em>your ideas</em> to life.</h2>
              <p>Let’s collaborate to build useful websites, apps and data projects that move your business forward.</p>
              <div className="cbtns">
                <a className="btn" href="#contact">Start a project →</a>
                <a className="btn ghost" href="#work">View my work ↗</a>
              </div>
              <div className="cmeta"><span>{LOCATION}</span><b>{time}</b></div>
            </div>
          </div>
        </section>

        <section className="dark contact" id="contact">
          <div className="wrap cgrid">
            <div className="cphoto"><img src={princePicture} alt="" /></div>
            <div>
              <h2>Let’s chat</h2>
              <dl className="cd">
                <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a> <button type="button" onClick={copyEmail}>{copied ? 'Copied' : 'Copy'}</button></dd></div>
                <div><dt>Phone</dt><dd><a href={PHONE_LINK}>{PHONE_DISPLAY}</a></dd></div>
                <div><dt>Location</dt><dd>{LOCATION}</dd></div>
              </dl>
              <nav className="cnav" aria-label="Footer">
                {NAV.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
              </nav>
              <Socials />
            </div>
          </div>
        </section>
      </main>

      <footer className="dark">
        <div className="wrap">
          <div className="giant" aria-hidden="true">Prince<br />Praise</div>
          <div className="fbar"><span>© 2026 Prince Praise. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
          <p className="made">MR.ROYAL — Designed &amp; built by Prince</p>
        </div>
      </footer>
    </>
  )
}