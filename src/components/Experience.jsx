import { useEffect } from 'react'
import { LuMinus, LuPlus } from 'react-icons/lu'
import { roles } from '../data/experience'

export default function Experience() {
  useEffect(() => {
    function revealInternship() {
      const target = document.getElementById(window.location.hash.slice(1))
      if (!target?.matches('.role-item > summary[id]')) return

      target.parentElement.open = true
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'start' })
    }

    // Following a link to the current fragment does not fire hashchange.
    function handleRepeatLink(event) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      const href = event.target.closest?.('a')?.getAttribute('href')
      if (href && href === window.location.hash) revealInternship()
    }

    revealInternship()
    window.addEventListener('hashchange', revealInternship)
    document.addEventListener('click', handleRepeatLink)
    return () => {
      window.removeEventListener('hashchange', revealInternship)
      document.removeEventListener('click', handleRepeatLink)
    }
  }, [])

  return (
    <section className="experience section-block" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <h2 className="display-heading" id="experience-heading">Internships &amp; leadership<span className="accent">.</span></h2>
        <div className="role-list">
          {roles.map(({ id, organization, role, date, description, icon: Icon }) => (
            <details key={organization} className="role-item" open={id === 'pembina'}>
              <summary id={id ? `internship-${id}` : undefined}>
                <span className="role-icon"><Icon aria-hidden="true" /></span>
                <span className="role-title"><strong>{role}</strong><span>{organization}</span></span>
                <span className="role-date">{date}</span>
                <span className="expand-icon" aria-hidden="true"><LuPlus className="when-closed" /><LuMinus className="when-open" /></span>
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
