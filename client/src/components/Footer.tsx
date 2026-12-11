import { Mail, MapPin, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-contact">
        <div><span>Contact number</span><a href="tel:+447441924582"><Phone size={18} /> +44 74419 24582</a></div>
        <div><span>Our location</span><p><MapPin size={18} /> Belfast, Northern Ireland, UK</p></div>
        <div><span>Official email</span><a href="mailto:support@nextleapeducation.com"><Mail size={18} /> support@nextleapeducation.com</a></div>
      </div>
      <div className="footer-main">
        <div className="footer-brand"><div className="brand footer-logo"><span>NEX</span><b>T</b><span>LE</span><b>A</b><span>P</span></div><p>Practical learning for ambitious technology careers.</p></div>
        <div><h3>Learn</h3><a href="#programmes">Data Analytics</a><a href="#programmes">Data Science</a><a href="#programmes">Generative AI</a><a href="#programmes">Cyber Security</a></div>
        <div><h3>Company</h3><a href="#about">About us</a><a href="#success-stories">Student outcomes</a><a href="#events">Events</a><a href="#career-resources">Resources</a></div>
        <div className="consultation"><h3>Free consultation</h3><p>Get a personalised learning plan from our team.</p><a className="button button-light" href="mailto:support@nextleapeducation.com">Talk to an advisor</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 NextLeap Education</span><div><a href="#top">Privacy</a><a href="#top">Terms</a></div></div>
    </footer>
  )
}
