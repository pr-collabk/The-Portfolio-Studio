import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp, ArrowUpRight, BrainCircuit, Check, CodeXml, Copy, Database, Download, GraduationCap, Layers,
  Mail, MapPin, Menu, Moon, Plus, Server, Sun, Terminal, X,
} from 'lucide-react'
import { siDjango, siDocker, siGit, siOpenai, siPostgresql, siPython, siReact } from 'simple-icons'
import { contact, education, experience, projects, skills } from './profile'
import Projects from './Projects'
import PortfolioTerminal from './Terminal'

const sections = ['About', 'Projects', 'Experience', 'Skills', 'Contact']

function Brand({ compact = false }) {
  return (
    <a href="#about" aria-label="Priyanka Gupta, back to top" className="wordmark">
      <span className="mark" aria-hidden="true">PG</span>
      {!compact && <span className="wordmark-name" aria-hidden="true">Priyanka Gupta<span>.</span></span>}
    </a>
  )
}

function LinkedInIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor">
      <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM5 9h3v10H5V9Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9h3v1.4c.7-1.1 1.8-1.7 3.2-1.7 3 0 3.8 1.9 3.8 4.7V19h-3v-5c0-1.5-.3-2.6-1.8-2.6-1.6 0-2.2 1.1-2.2 2.6v5h-3V9Z" />
    </svg>
  )
}

function LinkedIn() {
  return (
    <a className="linkedin" href={contact.linkedIn} target="_blank" rel="noreferrer">
      <LinkedInIcon />
      LinkedIn
    </a>
  )
}

function ThemeSwitch() {
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')
  const label = light ? 'Switch to dark theme' : 'Switch to light theme'
  function toggle() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = light ? '#101114' : '#fbfaf7'
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Session only */ }
    setLight(!light)
  }

  return (
    <button className="icon-button theme" type="button" onClick={toggle} aria-label={label} title={label}>
      {light ? <Moon size={21} /> : <Sun size={22} />}
    </button>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('About')
  const menu = useRef(null)

  useEffect(() => {
    const blocks = sections.map(name => document.getElementById(name.toLowerCase()))
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const current = blocks.findLastIndex(block => block.getBoundingClientRect().top < window.innerHeight * 0.35)
      setActive(atEnd ? 'Contact' : sections[Math.max(0, current)])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      } else if (!event.target.closest('header')) setOpen(false)
    }
    const close = () => setOpen(false)
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return (
    <header onClick={e => { if (e.target.closest('a')) setOpen(false) }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <div className="wrap masthead">
        <Brand />
        <div className="header-actions">
          <ThemeSwitch />
          <a className="button resume" href={contact.resume} download><Download size={17} />Resume</a>
          <button type="button" ref={menu} className="icon-button menu" aria-controls="navigation" aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main" className={open ? 'expanded' : ''}>
          {sections.map(name =>
            <a key={name} href={'#' + name.toLowerCase()} aria-current={active === name ? 'location' : undefined}>
              {name}
            </a>,
          )}
        </nav>
      </div>
    </header>
  )
}

const technologies = [
  [siPython, '#4695d0'],
  [siDjango, 'var(--django)'],
  [siPostgresql, 'var(--postgres)'],
  [siReact, '#16b9df'],
  [siDocker, '#258bef'],
  [siOpenai, 'var(--ink)'],
  [siGit, '#ef5031'],
]

function TechnologyStrip() {
  return (
    <div className="tech-strip">
      <ul className="wrap technologies" aria-label="Core technologies">
        {technologies.map(([icon, color]) => (
          <li key={icon.slug}>
            <svg viewBox="0 0 24 24" height="32" width="32" aria-hidden="true" fill={color}>
              {icon === siPython ? <>
                <path d={icon.path.split('zm13.09')[0] + 'z'} />
                <path d={icon.path.split('zm13.09')[0] + 'z'} transform="rotate(180 12 12)" fill="#ffca3a" />
              </> : <path d={icon.path} />}
            </svg>
            {icon.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

const terminalKey = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'

function About({ openTerminal }) {
  return (
    <section id="about" aria-labelledby="name">
      <div className="wrap intro">
        <div className="intro-copy">
          <p className="greeting">Hello, I’m</p>
          <h1 id="name">Priyanka Gupta<span>.</span></h1>
          <p className="role">Python Backend &amp; AI Engineer</p>
          <p className="summary">
            I built a Django backend for about <strong>20 microservices</strong> and a RAG chatbot for <strong>six messaging channels</strong>. I also write Python tools to test AI agents.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects"><Layers size={19} />View projects</a>
            <a className="button secondary" href="#contact"><Mail size={19} />Get in touch</a>
          </div>
          <div className="meta">
            <span><MapPin size={18} />{contact.location}</span>
            <LinkedIn />
          </div>
        </div>
        <button type="button" className="desktop-art" onClick={openTerminal}
          aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" aria-label="Open portfolio terminal">
          <img src="/images/desktop.webp" width="1402" height="1122" fetchPriority="high"
            alt="A smiling indigo retro computer next to a plant and a coffee mug." />
          <span className="terminal-launch"><Terminal size={17} />Open terminal<kbd>{terminalKey}</kbd></span>
        </button>
      </div>
      <TechnologyStrip />
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section ruled" aria-labelledby="career-title">
      <div className="wrap split">
        <h2 id="career-title">Experience<span>.</span></h2>
        <div className="jobs">
          {experience.map((job, index) => (
            <details key={job.company} name="employment" open={index === 0}>
              <summary>
                <span className="monogram" aria-hidden="true">{job.short}</span>
                <span className="job-heading">
                  <strong>{job.company}</strong>
                  <span>{job.role}</span>
                </span>
                <span className="date">{job.dates}</span>
                <Plus className="toggle" />
              </summary>
              <div className="job-details">
                <span className="label">{job.location}</span>
                {job.details.map(detail => <p key={detail}>{detail}</p>)}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const skillIcons = [Server, BrainCircuit, Database, CodeXml]

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="split">
          <h2 id="skills-title">Skills<span>.</span></h2>
          <div className="skill-grid">
            {skills.map((group, index) => {
              const Icon = skillIcons[index]
              return (
                <div key={group.name}>
                  <h3><Icon size={21} />{group.name}</h3>
                  <ul className="tags">{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                </div>
              )
            })}
          </div>
        </div>
        <div className="split education">
          <h2>Education<span>.</span></h2>
          <div>
            {education.map(item =>
              <div className="degree" key={item.school}>
                <GraduationCap size={28} strokeWidth={1.7} />
                <div><h3>{item.degree}</h3><p>{item.school}</p></div>
                <span className="date">{item.years}</span>
              </div>,
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const [emailUser, emailDomain] = contact.email.split('@')

function Contact() {
  const [status, setStatus] = useState('')
  const emailLink = useRef(null)
  const timer = useRef(null)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setStatus('Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(emailLink.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setStatus('Email selected. Copy it to your clipboard.')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus(''), 2800)
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-content">
          <div>
            <p className="contact-eyebrow"><Terminal aria-hidden="true" size={19} strokeWidth={2.5} /> Let’s talk</p>
            <h2>Get in touch<span>.</span></h2>
            <p>Have a project or role in mind? I’d love to hear about it.</p>
          </div>
          <ul className="contact-cards">
            <li className="contact-card">
              <span className="contact-icon"><Mail size={20} /></span>
              <span className="contact-text">
                <small>Email</small>
                <a ref={emailLink} href={'mailto:' + contact.email}>{emailUser}@<wbr />{emailDomain}</a>
              </span>
              <button type="button" className="copy-button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
                {status === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span className="copy-status" role="status">{status}</span>
            </li>
            <li>
              <a className="contact-card" href={contact.linkedIn} target="_blank" rel="noreferrer">
                <span className="contact-icon"><LinkedInIcon size={19} /></span>
                <span className="contact-text"><small>LinkedIn</small>Connect with me</span>
                <ArrowUpRight className="contact-arrow" aria-hidden="true" size={20} />
              </a>
            </li>
            <li className="contact-card">
              <span className="contact-icon"><MapPin size={20} /></span>
              <span className="contact-text"><small>Based in</small>{contact.location}</span>
            </li>
          </ul>
        </div>
        <div className="credits">
          <Brand compact />
          <span>© {new Date().getFullYear()} Priyanka Gupta</span>
          <a className="to-top" href="#about" aria-label="Back to top">
            <span>Back to top</span><ArrowUp aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false)
  useEffect(() => {
    function toggleTerminal(event) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return
      if (!terminalOpen && document.querySelector('dialog[open]')) return
      event.preventDefault()
      if (!event.repeat) setTerminalOpen(!terminalOpen)
    }
    window.addEventListener('keydown', toggleTerminal)
    return () => window.removeEventListener('keydown', toggleTerminal)
  }, [terminalOpen])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <About openTerminal={() => setTerminalOpen(true)} />
        <Projects projects={projects} />
        <Experience />
        <Skills />
      </main>
      <Contact />
      {terminalOpen && <PortfolioTerminal onClose={() => setTerminalOpen(false)} />}
    </>
  )
}
