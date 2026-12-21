import { useLayoutEffect, useRef, useState } from 'react'
import { Plus, X } from 'lucide-react'

function ProjectArt({ project }) {
  return (
    <img src={'/images/' + project.artwork + '.webp'} className="project-art"
      alt="" width="627" height="627" loading="lazy" />
  )
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null)

  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  return (
    <dialog ref={dialog} aria-labelledby="detail-title" onCancel={onClose}
      onClick={event => { if (event.target === dialog.current) onClose() }}>
      <article>
        <div className={'detail-banner ' + project.artwork}>
          <div>
            <span className="label">{project.company}</span>
            <h2 id="detail-title">{project.title}</h2>
            <span className="date">{project.date}</span>
          </div>
          <ProjectArt project={project} />
          <button className="close" aria-label="Close project" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="detail-copy">
          <h3>The challenge</h3><p>{project.challenge}</p>
          <h3>My work</h3><p>{project.solution}</p><p>{project.delivery}</p>
          <ul className="tags" aria-label="Technologies used">
            {project.tools.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
        </div>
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
            <div className="project-copy">
              <span className="label">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <button type="button" aria-haspopup="dialog" aria-label={'View ' + project.title}
                onClick={() => setSelected(project)}>
                View project <Plus size={17} />
              </button>
            </div>
            <ProjectArt project={project} />
          </article>
        ))}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
