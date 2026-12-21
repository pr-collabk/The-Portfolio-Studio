import { useLayoutEffect, useRef, useState } from 'react'
import { Database, MessagesSquare, Plus, X } from 'lucide-react'

const examples = [
  {
    topic: 'Payment',
    question: 'How do I pay for my order?',
    passage: 'Each pending order has a payment link on its details page.',
    reply: 'Open your order details and follow the payment link to complete your purchase.',
  },
  {
    topic: 'Tracking',
    question: 'Where can I track my package?',
    passage: 'The shipping confirmation email includes a tracking number and a link to the carrier.',
    reply: 'Check your shipping confirmation email. Follow the carrier link there to track your package.',
  },
  {
    topic: 'Invoice',
    question: 'Can I get a copy of my bill?',
    passage: 'Customers can download a PDF invoice from their order history after payment.',
    reply: 'Yes. Once you’ve paid, open your order history to download a PDF of your invoice.',
  },
]

function RagWalkthrough() {
  const [sample, setSample] = useState(examples[0])
  return (
    <section className="walkthrough" aria-label="RAG example">
      <h3>How RAG works</h3>
      <p>Choose a topic to compare a sample customer question, the passage retrieved from the knowledge base, and the reply.</p>
      <div className="choices" role="group" aria-label="Sample question">
        {examples.map(example =>
          <button key={example.topic} aria-pressed={sample === example} onClick={() => setSample(example)}>
            {example.topic}
          </button>,
        )}
      </div>
      <div className="sample" aria-live="polite" aria-atomic="true">
        <strong>{sample.question}</strong>
        <h4><Database size={16} />Qdrant search result</h4>
        <p>{sample.passage}</p>
        <h4><MessagesSquare size={16} />Chatbot reply</h4>
        <p>{sample.reply}</p>
      </div>
    </section>
  )
}

function ProjectArt({ project }) {
  return (
    <img src={'/images/' + project.artwork + '.webp'} className="project-art"
      alt="" width="627" height="627" loading="lazy" />
  )
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null)
  const [showExample, setShowExample] = useState(false)
  const { title, company, date, challenge, solution, delivery, tools } = project

  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  return (
    <dialog ref={dialog} className={'detail ' + project.artwork} aria-labelledby="detail-title" onCancel={onClose}
      onClick={event => { if (event.target === dialog.current) onClose() }}>
      <div className="detail-banner">
        <div>
          <span className="label">{company}</span>
          <h2 id="detail-title">{title}</h2>
          <span className="date">{date}</span>
        </div>
        <ProjectArt project={project} />
        <button className="icon-button close" aria-label="Close project" onClick={onClose}><X size={21} /></button>
      </div>
      {project.walkthrough === 'rag' && (
        <div className="views" role="group" aria-label="Project view">
          <button aria-pressed={!showExample} onClick={() => setShowExample(false)}>Case study</button>
          <button aria-pressed={showExample} onClick={() => setShowExample(true)}>RAG walkthrough</button>
        </div>
      )}
      <article key={showExample} className="detail-copy" tabIndex={0}
        aria-label={title + (showExample ? ' walkthrough' : ' case study')}>
        {showExample ? <RagWalkthrough /> : <>
          <h3>The challenge</h3><p>{challenge}</p>
          <h3>What I built</h3><p>{solution}</p><p>{delivery}</p>
          <ul className="tags" aria-label="Technologies used">
            {tools.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
        </>}
      </article>
    </dialog>
  )
}

export default function Projects({ projects }) {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const filters = ['All', 'Backend', 'AI applications', 'AI evaluation']
  const visible = projects.filter(project => category === 'All' || category === project.category)

  return (
    <section id="projects" className="wrap section" aria-labelledby="projects-title">
      <div className="project-heading">
        <h2 id="projects-title">Selected projects<span>.</span></h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(filter =>
            <button key={filter} type="button" aria-pressed={category === filter}
              onClick={() => setCategory(filter)}>{filter}</button>,
          )}
        </div>
      </div>
      <div className="projects">
        {visible.map(project => (
          <article className={'project ' + project.artwork} key={project.title}>
            <span className="label">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <ProjectArt project={project} />
            <div className="project-foot">
              <button type="button" aria-haspopup="dialog" aria-label={'View ' + project.title}
                onClick={() => setSelected(project)}>
                View project <Plus size={16} strokeWidth={2.4} />
              </button>
              <ul className="stack" aria-label="Highlights">
                {project.highlights.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
