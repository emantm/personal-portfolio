import { LuMapPin } from 'react-icons/lu'

const courses = [
  'Data Structures & Algorithms',
  'Software Engineering',
  'Computer Organization & Programming',
]

export default function About() {
  return (
    <section className="section-block education-section" id="education" aria-labelledby="education-heading">
      <div className="container" id="about">
        <h2 className="display-heading" id="education-heading">Education<span className="accent">.</span></h2>
        <div className="education-layout">
          <div className="education-program">
            <h3>University of British Columbia</h3>
            <p className="education-degree">B.Sc. in Computer Science</p>
            <p className="education-minor">Minor in Business Management</p>
            <div className="education-meta">
              <span><LuMapPin aria-hidden="true" /> Kelowna, BC</span>
            </div>
          </div>
          <div className="education-study">
            <h3>Selected coursework</h3>
            <ul className="education-courses">
              {courses.map((course) => <li key={course}>{course}</li>)}
            </ul>
            <p className="education-note">As a UBC teaching assistant, I led labs on assembly language and worked one-on-one with students on how a computer stores and retrieves data.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
