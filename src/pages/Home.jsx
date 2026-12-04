import { LuFolderOpen, LuGraduationCap, LuMapPin } from 'react-icons/lu'
import InternshipHighlights from '../components/InternshipHighlights'

export default function Home() {
  return (
    <section id="home" className="intro" aria-labelledby="intro-name">
      <div className="container intro-grid">
        <div className="intro-copy">
          <p className="role-label"><span className="role-line" /> Software development &amp; AI</p>
          <h1 id="intro-name">Emmanuel<br />Okoye<span className="accent">.</span></h1>
          <p className="intro-summary">I’m a fourth-year computer science student at the University of British Columbia. I build full-stack applications with React, Next.js, Node.js, and MongoDB.</p>
          <div className="intro-actions">
            <a className="button button-primary" href="#projects"><LuFolderOpen aria-hidden="true" /> View projects</a>
            <a className="button button-secondary" href="#education"><LuGraduationCap aria-hidden="true" /> My education</a>
          </div>
          <p className="intro-location"><LuMapPin aria-hidden="true" /> Calgary, Alberta</p>
        </div>
        <div className="intro-highlights"><InternshipHighlights /></div>
      </div>
    </section>
  )
}
