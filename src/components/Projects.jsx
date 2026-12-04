import { useEffect, useRef, useState } from 'react'
import {
  FiCode,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiMail,
  FiPlus,
  FiX,
  FiZap,
} from 'react-icons/fi'
import { SiN8N } from 'react-icons/si'
import './Projects.css'

const projects = [
  {
    id: 'ctms',
    title: 'CTMS task manager',
    description:
      'Four classmates and I built a task manager for COSC 310. Teammates can assign work, set deadlines, and track progress together.',
    tags: ['Next.js', 'MongoDB', 'JavaScript'],
    detail:
      'Our team built the interface and REST API in Next.js and stored task records in MongoDB. Assigning a task sends an email to the people responsible. Members can also search by assignee, priority, or due date.',
    contactLabel: 'Ask about the source',
  },
  {
    id: 'n8n',
    title: 'Workflow automation with n8n',
    description:
      'I use n8n to connect apps and automate repetitive tasks for individuals and small businesses.',
    tags: ['n8n', 'AI', 'Workflow automation'],
    detail:
      'In n8n, I connect a trigger to the actions it should start. In the example shown here, a single event branches into two steps, saving a record and sending a notification.',
  },
  {
    id: 'ecodes',
    title: 'ECODES',
    description:
      'Through ECODES, I build websites for clients and create tutorials for people learning to code.',
    tags: ['Web development', 'Technical education'],
    detail:
      'I started ECODES to bring my freelance web development and teaching together. I create coding tutorials for beginners, especially people from communities underrepresented in tech.',
  },
]

function BoardArt() {
  const columns = [
    { label: 'To do', items: ['Plan release', 'Write tests'] },
    { label: 'In progress', items: ['Build feature'] },
    { label: 'Done', items: ['Set up project', 'Review changes'] },
  ]

  return (
    <div className="work-art work-art-board" aria-hidden="true">
      <div className="work-board-surface">
        <div className="work-board-top">
          <FiLayers />
          <b>CTMS</b>
          <span>Team workspace</span>
        </div>
        <div className="work-board-title">
          Project board <i />
          <i />
          <i />
        </div>
        <div className="work-board-columns">
          {columns.map(({ label, items }, column) => (
            <div
              key={label}
              className={'work-board-column work-column-' + column}
            >
              <div className="work-column-title">
                <i />
                {label}
              </div>
              {items.map((item) => (
                <div className="work-board-task" key={item}>
                  <i />
                  <span>{item}</span>
                  <div className="work-task-footer">
                    <b />
                    <b />
                    <em />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function WorkflowArt() {
  return (
    <div className="work-art work-art-flow" aria-hidden="true">
      <div className="work-flow-map">
        <i className="work-flow-wire wire-input" />
        <i className="work-flow-wire wire-top" />
        <i className="work-flow-wire wire-bottom" />
        <div className="work-flow-node flow-trigger">
          <FiZap />
          <span>Trigger</span>
        </div>
        <div className="work-flow-node flow-core">
          <SiN8N />
          <b>n8n</b>
        </div>
        <div className="work-flow-node flow-store">
          <FiDatabase />
          <span>Store</span>
        </div>
        <div className="work-flow-node flow-notify">
          <FiMail />
          <span>Notify</span>
        </div>
      </div>
    </div>
  )
}

function StudioArt() {
  return (
    <div className="work-art work-art-studio" aria-hidden="true">
      <div className="work-studio-mark">
        <FiCode />
        <b>ECODES</b>
      </div>
    </div>
  )
}

const art = { ctms: BoardArt, n8n: WorkflowArt, ecodes: StudioArt }

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (selected) dialogRef.current.showModal()
  }, [selected])

  return (
    <section
      id="projects"
      className="work-section"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="work-heading-row">
          <div>
            <h2 className="display-heading" id="work-heading">
              Selected projects<span className="accent">.</span>
            </h2>
          </div>
          <a
            className="work-github"
            href="https://github.com/emantm"
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub aria-hidden="true" />
            View GitHub
          </a>
        </div>
        <div className="work-grid">
          {projects.map((project) => {
            const Art = art[project.id]
            return (
              <article
                className={'work-card work-card-' + project.id}
                key={project.id}
              >
                <Art />
                <div className="work-card-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul
                    className="work-tags"
                    aria-label="Project technologies and focus"
                  >
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="work-action"
                    onClick={() => setSelected(project)}
                    aria-haspopup="dialog"
                  >
                    <FiPlus aria-hidden="true" />
                    Project details
                    <span className="work-sr"> for {project.title}</span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <dialog
        ref={dialogRef}
        className="work-dialog"
        aria-labelledby="work-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close()
        }}
      >
        <div className="work-dialog-inner">
          <button
            className="work-dialog-close"
            type="button"
            aria-label="Close project details"
            onClick={() => dialogRef.current.close()}
          >
            <FiX aria-hidden="true" />
          </button>
          {selected && (
            <>
              <p className="work-eyebrow">Project details</p>
              <h3 id="work-dialog-title">{selected.title}</h3>
              <p className="work-dialog-copy">{selected.detail}</p>
              <a
                className="work-action"
                href={
                  'mailto:emmanuelokoye82@gmail.com?subject=' +
                  encodeURIComponent(selected.title)
                }
              >
                <FiMail aria-hidden="true" />
                {selected.contactLabel || 'Email Emmanuel'}
              </a>
            </>
          )}
        </div>
      </dialog>
    </section>
  )
}
