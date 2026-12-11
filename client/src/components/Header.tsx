import { ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [open, setOpen] = useState(false)
  const [activeFormat, setActiveFormat] = useState<'live' | 'recorded'>('live')
  const [openDropdown, setOpenDropdown] = useState<'programmes' | 'why' | 'resources' | null>(null)

  return (
    <header className="site-header">
      <div className="top-utility-bar">
        <div className="container-full d-flex justify-content-between align-items-center">
          <ul className="utility-left">
            <li><a href="#contact"><i className="fa-solid fa-shield-halved" /> Verify Certificate</a></li>
            <li><a className="libutton" href="#contact"><i className="fa-brands fa-square-linkedin" /> Subscribe on LinkedIn</a></li>
          </ul>
          <ul className="utility-right">
            <li className="utility-cta"><a href="#contact" className="btn-utility"><i className="fa-solid fa-calendar-check" /> Book Strategy Call</a></li>
            <li><a href="https://wa.me/447441924582" target="_blank" rel="noreferrer"><i className="fa-brands fa-whatsapp" /> WhatsApp</a></li>
            <li><a href="tel:+447441924582"><i className="fa-solid fa-phone" /> Call Now</a></li>
          </ul>
        </div>
      </div>
      <nav className="navbar site-header-primary-nav mobile-sidenav navbar-sticky navbar-default validnavs white navbar-fixed no-background">
        <div className="container-full d-flex justify-content-between align-items-center">
          <div className="navbar-header">
            <button className="navbar-toggle" type="button" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
            <a className="navbar-brand" href="#top" aria-label="NextLeap Education home">
              <img src="/assets/img/logo.png" className="logo logo-display" alt="NextLeap Education" />
            </a>
            <div id="regionSwitcher">
              <button id="regionBtn" type="button" aria-label="Change region">
                <img src="https://flagcdn.com/w40/gb.png" alt="" />
                <span className="region-current-label">UK</span>
              </button>
            </div>
          </div>
          <div className={open ? 'collapse navbar-collapse in' : 'collapse navbar-collapse'} id="navbar-menu">
            <img src="/assets/img/logo.png" alt="NextLeap Education" />
            <button className="navbar-toggle mobile-close" type="button" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={22} /></button>
            <ul className="nav navbar-nav navbar-center" onMouseLeave={() => setOpenDropdown(null)}>
              <li className={openDropdown === 'programmes' ? 'dropdown open' : 'dropdown'} onMouseEnter={() => setOpenDropdown('programmes')}>
                <a href="#programmes" className="dropdown-toggle">Skill Programmes <ChevronDown size={13} /></a>
                <ul className="dropdown-menu nav-programme-menu">
                  <li className="nav-menu-group-title" role="presentation">Course Formats</li>
                  <li className={activeFormat === 'live' ? 'nav-submenu open' : 'nav-submenu'}>
                    <a href="#programmes" className="nav-submenu-toggle" onMouseEnter={() => setActiveFormat('live')} onClick={() => setActiveFormat('live')}>Live Mentor-Led Courses</a>
                      <ul className={activeFormat === 'live' ? 'dropdown-menu nav-programme-submenu active-submenu' : 'dropdown-menu nav-programme-submenu'}>
                        <li><a href="/uk/data-analytics">Data Analytics</a></li>
                        <li><a href="/uk/data-science">Data Science</a></li>
                        <li><a href="/uk/generative-ai">Generative AI</a></li>
                        <li><a href="/uk/agentic-ai">Agentic AI</a></li>
                        <li><a href="/uk/cyber-security">Cyber Security</a></li>
                        <li><a href="/uk/investment-banking">Investment Banking</a></li>
                        <li><a href="/uk/supply-chain-logistics">Supply Chain Logistics</a></li>
                      </ul>
                  </li>
                  <li className="nav-menu-divider" role="separator" />
                  <li className={activeFormat === 'recorded' ? 'nav-submenu open' : 'nav-submenu'}>
                    <a href="#programmes" className="nav-submenu-toggle" onMouseEnter={() => setActiveFormat('recorded')} onClick={() => setActiveFormat('recorded')}>Recorded Courses</a>
                      <ul className={activeFormat === 'recorded' ? 'dropdown-menu nav-programme-submenu active-submenu' : 'dropdown-menu nav-programme-submenu'}>
                        <li><a href="/uk/recorded-courses/data-analytics">Data Analytics</a></li>
                        <li><a href="/uk/recorded-courses/data-science">Data Science</a></li>
                        <li><a href="/uk/recorded-courses/generative-ai">Generative AI</a></li>
                        <li><a href="/uk/recorded-courses/cyber-security">Cyber Security</a></li>
                      </ul>
                  </li>
                  <li className="nav-menu-divider" role="separator" />
                  <li><a href="/uk/live-vs-recorded-courses">Compare Learning Formats</a></li>
                  <li className="nav-menu-divider" role="separator" />
                  <li><a href="/go/masters">Master's Programmes</a></li>
                  <li><a href="/uk/corporate-training">Corporate Training</a></li>
                </ul>
              </li>
              <li className={openDropdown === 'why' ? 'dropdown open' : 'dropdown'} onMouseEnter={() => setOpenDropdown('why')}>
                <a href="/uk/about-us" className="dropdown-toggle">Why NextLeap <ChevronDown size={13} /></a>
                <ul className="dropdown-menu">
                  <li><a href="/uk/accreditations">Accreditations</a></li>
                  <li><a href="/uk/career-paths">Career Paths</a></li>
                  <li><a href="/uk/industry-projects">Industry Projects</a></li>
                  <li><a href="/uk/placement-support">Career Support</a></li>
                </ul>
              </li>
              <li className={openDropdown === 'resources' ? 'dropdown open' : 'dropdown'} onMouseEnter={() => setOpenDropdown('resources')}>
                <a href="#career-resources" className="dropdown-toggle">Resources <ChevronDown size={13} /></a>
                <ul className="dropdown-menu">
                  <li><a href="/uk/ebooks">E-Books</a></li>
                  <li><a href="/uk/career-guides">Career Guides</a></li>
                  <li><a href="/uk/success-stories">Success Stories</a></li>
                  <li><a href="/uk/faq">FAQs</a></li>
                </ul>
              </li>
              <li><a href="/uk/blog">Blog</a></li>
              <li><a href="/uk/about-us">About Us</a></li>
              <li><a href="/uk/contact-us">Contact Us</a></li>
            </ul>
            <div className="mobile-utility-wrap">
              <span>Quick Links</span>
              <a href="#contact">Verify Certificate</a>
              <a href="#contact">Book Strategy Call</a>
              <a href="https://wa.me/447441924582" target="_blank" rel="noreferrer">WhatsApp</a>
              <a href="tel:+447441924582">Call Now</a>
            </div>
          </div>
          <div className="attr-right">
            <div className="attr-nav">
              <ul><li className="button"><a className="btn btn-style-one" href="/go/enroll">Enrol Now <i className="fa-solid fa-arrow-right" /></a></li></ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
