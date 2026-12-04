import { useEffect, useRef, useState } from 'react'
import { LuCheck, LuCopy, LuGithub, LuLinkedin, LuMail, LuPhone } from 'react-icons/lu'

const email = 'emmanuelokoye82@gmail.com'

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email address copied.')
    } catch {
      setCopyStatus('Select the email address to copy it.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopyStatus(''), 3500)
  }

  return (
    <section className="contact section-block" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-layout">
        <div>
          <h2 className="display-heading" id="contact-heading">Get in touch<span className="accent">.</span></h2>
          <p className="contact-note">Have a student project or internship opportunity in mind? I’d love to hear about it.</p>
        </div>
        <div className="contact-details">
          <div className="email-row">
            <a className="email-link" href={'mailto:' + email}><LuMail aria-hidden="true" />{email}</a>
            <button type="button" className="copy-button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
              {copyStatus === 'Email address copied.' ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
            </button>
          </div>
          <div className="contact-links">
            <a href="https://github.com/emantm" target="_blank" rel="noreferrer"><LuGithub aria-hidden="true" />GitHub</a>
            <a href="https://linkedin.com/in/emmanuelokoye1" target="_blank" rel="noreferrer"><LuLinkedin aria-hidden="true" />LinkedIn</a>
            <a href="tel:+15874393177"><LuPhone aria-hidden="true" />Call me</a>
          </div>
          <span role="status" className="copy-status">{copyStatus}</span>
        </div>
      </div>
    </section>
  )
}
