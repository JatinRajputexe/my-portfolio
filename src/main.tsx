import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Award, BookOpen, Braces, ChevronRight, Code2, ExternalLink, Menu, Moon, Network, Shield, Sparkles, Sun, Terminal, X } from 'lucide-react'
import { certification, club, futureSections, journey, links, profile, profileLinks, skills } from './content'
import './styles.css'

const nav = [
  ['About', 'about'], ['Skills', 'skills'], ['Work', 'projects'], ['Journey', 'journey'], ['Connect', 'connect'],
] as const

function App() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(true)
  const [active, setActive] = useState('about')
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-25% 0px -62% 0px', threshold: [0.1, 0.4] })
    nav.forEach(([, id]) => document.getElementById(id) && observer.observe(document.getElementById(id)!))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); setOpen(false) }

  return <main>
    <div className="page-grid" aria-hidden="true" />
    <header className="topbar">
      <button className="brand" onClick={() => scrollTo('about')} aria-label="Go to top"><span className="brand-mark">J.</span><span>Jatin</span></button>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, id]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => scrollTo(id)}>{label}</button>)}</nav>
      <div className="header-actions"><button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button><button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={21} /> : <Menu size={21} />}</button></div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(([label, id]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => scrollTo(id)}>{label}<ChevronRight size={16} /></button>)}</nav>}
    </header>

    <section className="hero shell" id="about">
      <motion.div className="hero-copy" initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <p className="eyebrow"><span className="status-dot" /> Open to learning</p>
        <h1>Learning to <em>defend</em><br />the digital world.</h1>
        <p className="intro">{profile.about}</p>
        <div className="hero-actions"><button className="primary-button" onClick={() => scrollTo('projects')}>Explore my work <ArrowDownRight size={18} /></button><a className="text-link" href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a></div>
      </motion.div>
      <motion.div className="signal-card" initial={reducedMotion ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65, delay: .1 }}>
        <div className="signal-top"><span>system_profile</span><span className="live">LIVE</span></div>
        <div className="terminal-line"><span className="muted">student@mait:~$</span> whoami</div>
        <div className="terminal-output"><strong>Jatin</strong><span>{profile.role}</span><span>{profile.year} · MAIT Delhi</span></div>
        <div className="terminal-line"><span className="muted">student@mait:~$</span> focus --current</div>
        <div className="focus-pill"><Shield size={17} /> Cybersecurity</div>
      </motion.div>
      <div className="scroll-cue"><span>Scroll to explore</span><ArrowDownRight size={16} /></div>
    </section>

    <section className="shell section about-section">
      <div className="section-heading"><p className="eyebrow">01 / About</p><h2>Rooted in curiosity.<br />Focused on security.</h2></div>
      <div className="about-text"><p>{profile.about}</p><div className="details"><div><span>Based in</span><strong>Delhi, India</strong></div><div><span>Institution</span><strong>MAIT</strong></div><div><span>Current focus</span><strong>Cybersecurity</strong></div></div></div>
    </section>

    <section className="shell section" id="skills"><div className="section-heading"><p className="eyebrow">02 / Technical skills</p><h2>The toolkit<br />I’m growing.</h2></div><div className="skill-grid">{skills.map((skill, i) => { const Icon = skill.icon; return <motion.article className="skill-card" key={skill.name} initial={reducedMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><Icon size={25} /><h3>{skill.name}</h3><p>{skill.detail}</p><span className="card-arrow"><ArrowUpRight size={17} /></span></motion.article> })}</div></section>

    <section className="shell section" id="projects"><div className="section-heading"><p className="eyebrow">03 / Projects</p><h2>Learning by<br />building.</h2></div><article className="project-card"><div className="project-visual"><div className="radar"><i /><i /><i /><b /></div><span className="visual-label">NETWORK / MONITOR</span></div><div className="project-body"><div className="card-kicker"><span>In progress</span><span>01</span></div><h3>Network Sentinel</h3><p>A cybersecurity-focused project currently in development. Follow its progress and explore the repository on GitHub.</p><a className="primary-button compact" href={links.networkSentinel} target="_blank" rel="noreferrer">View repository <ExternalLink size={16} /></a></div></article></section>

    <section className="shell section certification-section"><div className="cert-card"><div className="cert-icon"><Shield size={31} /></div><div><p className="eyebrow">Certification</p><h3>{certification.name}</h3><p>Issued by {certification.issuer}</p></div><Award className="cert-stamp" size={36} /></div><div className="club-card"><p className="eyebrow">Society & club</p><h3>{club.name}</h3><p>{club.description}</p><Sparkles size={20} /></div></section>

    <section className="shell section" id="journey"><div className="section-heading"><p className="eyebrow">04 / Journey</p><h2>One path.<br />Always evolving.</h2></div><div className="timeline">{journey.map((item, i) => <article key={item.label} className="timeline-item"><span className="timeline-dot">0{i + 1}</span><div><p className="timeline-label">{item.label}</p><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div><div className="goal-banner"><span className="goal-icon"><Braces size={24} /></span><div><p className="eyebrow">Future goal</p><h3>{profile.goals}</h3></div></div></section>

    <section className="shell section future-section"><div className="section-heading"><p className="eyebrow">Portfolio in progress</p><h2>A living portfolio,<br />ready to grow.</h2></div><div className="future-grid">{futureSections.map((item) => { const Icon = item.icon; return <article key={item.title} className="future-card"><Icon size={20} /><div><h3>{item.title}</h3><p>{item.description}</p></div><span>Coming soon</span></article> })}</div></section>

    <section className="shell section connect-section" id="connect"><div className="section-heading"><p className="eyebrow">05 / Connect</p><h2>Find me<br />online.</h2><p className="living-note">This is a living portfolio. New work, milestones, and links will be added over time.</p></div><div className="profile-grid">{profileLinks.map((item) => { const Icon = item.icon; return <a href={item.href} target="_blank" rel="noreferrer" className={`profile-card ${item.tone}`} key={item.label}><Icon size={23} /><div><h3>{item.label}</h3><p>{item.handle}</p></div><ArrowUpRight size={18} /></a> })}<article className="profile-card muted-profile"><BookOpen size={23} /><div><h3>Portfolio links</h3><p>Future updates</p></div><span>Coming soon</span></article></div></section>
    <footer className="shell"><span>© {new Date().getFullYear()} Jatin</span><span>Built with curiosity & care.</span><button onClick={() => scrollTo('about')}>Back to top ↑</button></footer>
  </main>
}

export default App

createRoot(document.getElementById('root')!).render(<App />)
