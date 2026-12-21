import { useLayoutEffect, useRef, useState } from 'react'
import { ChevronRight, CornerDownLeft, SquareTerminal, X } from 'lucide-react'
import { contact, experience, projects, skills } from './profile'

const shortcuts = ['about', 'projects', 'experience', 'skills', 'contact', 'resume', 'help', 'clear']

function Reply({ command, onClose }) {
  switch (command) {
    case 'about':
      return <p>I’m Priyanka Gupta, a Python backend and AI engineer in {contact.location}. I build Django services, chatbots and tools for evaluating AI agents.</p>
    case 'projects':
      return <>
        <ul>{projects.map(project => <li key={project.title}>
          <strong>{project.title}</strong> · {project.tools.slice(0, 3).join(', ')}
        </li>)}</ul>
        <a href="#projects" onClick={onClose}>Explore projects</a>
      </>
    case 'experience':
      return <>
        <ul>{experience.map(job => <li key={job.company}>
          <strong>{job.company}</strong> · {job.role} ({job.dates})
        </li>)}</ul>
        <a href="#experience" onClick={onClose}>See work history</a>
      </>
    case 'skills':
      return <ul>{skills.map(group => <li key={group.name}>
        <strong>{group.name}</strong> · {group.tools.join(', ')}
      </li>)}</ul>
    case 'contact':
      return <p>
        <a href={'mailto:' + contact.email}>{contact.email}</a>
        {' · '}<a href={contact.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
    case 'resume':
      return <a href={contact.resume} download>Download my resume (PDF)</a>
    case 'help':
      return <p>Choose a command below or type it and press Enter. Use the up and down keys to revisit commands. Type “clear” to start over or “exit” to close.</p>
    default:
      return <p>Unknown command. Try “help” or choose a command below.</p>
  }
}

export default function Terminal({ onClose }) {
  const dialog = useRef(null)
  const log = useRef(null)
  const input = useRef(null)
  const [history, setHistory] = useState([])
  const [draft, setDraft] = useState('')
  const [cursor, setCursor] = useState(null)
  const value = cursor === null ? draft : history[cursor]

  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    input.current.focus()
    return () => node.close()
  }, [])

  useLayoutEffect(() => {
    const panel = log.current
    // Keep the start of a long reply visible on smaller screens.
    panel.scrollTop = panel.lastElementChild.offsetTop - panel.firstElementChild.offsetTop
  }, [history])

  function run(raw) {
    const command = raw.trim().toLowerCase()
    if (command === 'exit') return onClose()
    if (command) setHistory(prev => command === 'clear' ? [] : [...prev, command])
    setCursor(null)
    setDraft('')
    input.current.focus()
  }

  function recall(event) {
    if (event.nativeEvent.isComposing || !['ArrowUp', 'ArrowDown'].includes(event.key)) return
    event.preventDefault()
    const index = (cursor ?? history.length) + (event.key === 'ArrowUp' ? -1 : 1)
    setCursor(!history.length || index >= history.length ? null : Math.max(0, index))
  }

  return (
    <dialog className="terminal" ref={dialog} aria-labelledby="terminal-title" onCancel={onClose}
      onClick={event => { if (event.target === dialog.current) onClose() }}>
      <div className="terminal-shell">
        <div className="terminal-bar">
          <SquareTerminal size={19} />
          <h2 id="terminal-title">Portfolio terminal</h2>
          <button type="button" className="terminal-close" aria-label="Close terminal" onClick={onClose}><X size={19} /></button>
        </div>
        <div className="terminal-log" ref={log} role="log" aria-label="Command history" tabIndex={0}>
          <p className="terminal-hint" id="terminal-hint">Type “help” or choose a command below.</p>
          {history.map((command, index) => (
            <div className="terminal-entry" key={index}>
              <div className="terminal-command"><span className="terminal-prompt" aria-hidden="true">&gt; </span>{command}</div>
              <Reply command={command} onClose={onClose} />
            </div>
          ))}
        </div>
        <form className="terminal-form" onSubmit={event => { event.preventDefault(); run(value) }}>
          <label className="terminal-prompt" htmlFor="terminal-input"><ChevronRight size={19} /></label>
          <input id="terminal-input" ref={input} aria-label="Portfolio command" aria-describedby="terminal-hint"
            placeholder="Enter a command" autoComplete="off" autoCapitalize="none" spellCheck={false}
            maxLength={64} value={value} onKeyDown={recall}
            onChange={event => { setDraft(event.target.value); setCursor(null) }} />
          <button type="submit" aria-label="Run command"><CornerDownLeft size={18} /></button>
        </form>
        <div className="terminal-shortcuts" role="group" aria-label="Commands">
          {shortcuts.map(command => <button type="button" key={command} onClick={() => run(command)}>{command}</button>)}
        </div>
      </div>
    </dialog>
  )
}
