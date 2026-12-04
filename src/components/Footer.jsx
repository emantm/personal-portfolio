import { LuTerminal } from 'react-icons/lu'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home" aria-label="Emmanuel Okoye, back to top"><LuTerminal aria-hidden="true" /> emmanuel.dev</a>
        <span>© {new Date().getFullYear()} Emmanuel C. Okoye</span>
      </div>
    </footer>
  )
}
