import { useRef, useState } from 'react'
import {
  LuBookOpen, LuBot, LuBriefcaseBusiness, LuDatabase, LuFileText,
  LuLayers, LuMessageSquare, LuMonitor, LuNotebookPen, LuServer,
} from 'react-icons/lu'
import { internships } from '../data/experience'
import './InternshipHighlights.css'

const highlights = {
  pembina: {
    title: 'A chatbot for RightAngle',
    summary: 'I built a chatbot to help commercial analysts find system information and get answers to their RightAngle questions.',
    steps: [[LuMessageSquare, 'Analyst question'], [LuBot, 'Chatbot'], [LuBookOpen, 'System information']],
  },
  enerflex: {
    title: 'Asset tracking for field technicians',
    summary: 'I built React and Node.js features for tracking parts and service records, then refactored backend queries to improve API performance.',
    steps: [[LuMonitor, 'React interface'], [LuServer, 'Node.js API'], [LuDatabase, 'Service records']],
  },
  outlier: {
    title: 'Training large language models',
    summary: 'I curated training data, contributed to model fine-tuning, and documented the work so others could understand how the models behaved.',
    steps: [[LuDatabase, 'Curate data'], [LuLayers, 'Fine-tune models'], [LuNotebookPen, 'Document results']],
  },
}

export default function InternshipHighlights() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabs = useRef([])

  function navigateTabs(event, index) {
    const last = internships.length - 1
    const destinations = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = destinations[event.key]
    if (typeof next !== 'number') return
    event.preventDefault()
    setActiveIndex(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="internship-highlights" aria-labelledby="highlights-heading">
      <div className="highlights-heading">
        <LuBriefcaseBusiness aria-hidden="true" />
        <h2 id="highlights-heading">Internship highlights</h2>
      </div>
      <div className="highlights-tabs" role="tablist" aria-label="Choose an internship">
        {internships.map(({ id, shortName }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={'highlight-tab-' + id}
            aria-controls={'highlight-panel-' + id}
            aria-selected={activeIndex === index}
            tabIndex={activeIndex === index ? 0 : -1}
            ref={element => { tabs.current[index] = element }}
            onClick={() => setActiveIndex(index)}
            onKeyDown={event => navigateTabs(event, index)}
          >
            {shortName}
          </button>
        ))}
      </div>
      {internships.map(({ id, shortName, date }, index) => {
        const { title, summary, steps } = highlights[id]
        return (
          <div key={id} id={'highlight-panel-' + id} role="tabpanel"
            aria-labelledby={'highlight-tab-' + id} hidden={activeIndex !== index}>
            <ol className="highlight-workflow" aria-label="How the work fits together">
              {steps.map(([Icon, label]) => (
                <li key={label}>
                  <span className="highlight-step-icon"><Icon aria-hidden="true" /></span>
                  <span>{label}</span>
                </li>
              ))}
            </ol>
            <div className="highlight-story">
              <h3>{title}</h3>
              <p>{summary}</p>
              <div className="highlight-footer">
                <span>{date}</span>
                <a href={'#internship-' + id} aria-label={'Read about my internship at ' + shortName}>
                  <LuFileText aria-hidden="true" /> Role details
                </a>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
