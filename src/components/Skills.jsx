import { SiJavascript, SiMongodb, SiN8N, SiNextdotjs, SiNodedotjs, SiPython, SiReact } from 'react-icons/si'

const tools = [
  [SiReact, 'React'],
  [SiNextdotjs, 'Next.js'],
  [SiNodedotjs, 'Node.js'],
  [SiPython, 'Python'],
  [SiJavascript, 'JavaScript'],
  [SiMongodb, 'MongoDB'],
  [SiN8N, 'n8n'],
]

export default function Skills() {
  return (
    <section className="toolkit" id="skills" aria-label="Technology stack">
      <div className="container toolkit-inner">
        <p className="tech-label">Tech stack</p>
        <ul>{tools.map(([Icon, name]) => <li key={name}><Icon aria-hidden="true" /><span>{name}</span></li>)}</ul>
      </div>
    </section>
  )
}
