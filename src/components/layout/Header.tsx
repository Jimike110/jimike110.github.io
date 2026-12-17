import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { chapters } from '../../content/chapters'
import { person, socials } from '../../content/person'
import { resumeHref } from '../../i18n/locale'

const nav = [{ label: 'Index', href: '/' }, ...chapters.map((c) => ({ label: c.short, href: c.href }))]

export function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const tick = () => {
      const value = new Intl.DateTimeFormat('en-GB', {
        timeZone: person.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date())
      setTime(value)
    }
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`site-head${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-head__inner">
          <Link to="/" className="brand" aria-label="Michael Oladoye — home" data-cursor="Home">
            <span className="brand__name">Michael Oladoye</span>
            <span className="brand__mark">Jimike · Software Engineer</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => {
              const isResume = item.href === '/resume'
              const to = isResume ? resumeHref() : item.href
              return (
                <NavLink
                  key={item.href}
                  to={to}
                  end={item.href === '/'}
                  className={({ isActive }) => {
                    const active = isResume
                      ? pathname === '/resume' || pathname === '/ru/resume'
                      : isActive
                    return `nav__link${active ? ' is-active' : ''}`
                  }}
                >
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          <div className="head-right">
            <span className="head-time">{time} SPB</span>
            <Link to="/contact" className="pill" data-cursor="Write">
              Let’s talk
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="menu-btn__bars" aria-hidden="true">
                <span />
                <span />
              </span>
              {open ? 'Close' : 'Contents'}
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav className="menu__list" aria-label="Contents">
          {chapters.map((chapter) => (
            <div className="menu__item" key={chapter.href}>
              <Link to={chapter.href} className="menu__link" onClick={() => setOpen(false)}>
                <span className="menu__num">{chapter.n}</span>
                <span>{chapter.label}</span>
              </Link>
            </div>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <div className="menu__socials">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
