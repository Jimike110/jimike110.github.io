import { Link } from 'react-router-dom'
import { chapters } from '../../content/chapters'
import { person, socials } from '../../content/person'
import { ThemeSwitch } from '../ui/ThemeSwitch'

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="shell">
        <div className="foot-top">
          <div>
            <span className="label muted">The end — for now</span>
            <h2 className="foot-title">
              Let’s write the <em className="em">next chapter.</em>
            </h2>
          </div>
          <div className="foot-cta">
            <a className="foot-mail" href={`mailto:${person.email}`} data-cursor="Email">
              {person.email}
            </a>
            <p className="foot-note">
              {person.availability}. Based in {person.location}, working with teams anywhere.
            </p>
          </div>
        </div>

        <div className="foot-grid">
          <div className="foot-col">
            <h3>Chapters</h3>
            <ul>
              <li>
                <Link to="/">Index</Link>
              </li>
              {chapters.map((chapter) => (
                <li key={chapter.href}>
                  <Link to={chapter.href}>{chapter.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="foot-col">
            <h3>Elsewhere</h3>
            <ul>
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer noopener">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="foot-col">
            <h3>Colophon</h3>
            <ul>
              <li>
                <span>{person.location}</span>
              </li>
              <li>
                <span>Newsreader &amp; Inter Tight</span>
              </li>
              <li>
                <span>React, TypeScript, Vite</span>
              </li>
              <li>
                <span>Vol. 01 — 2026</span>
              </li>
            </ul>
          </div>
          <div className="foot-col">
            <h3>Start here</h3>
            <ul>
              <li>
                <Link to="/work">Selected work</Link>
              </li>
              <li>
                <Link to="/resume">Résumé</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <a href={person.oldSite} target="_blank" rel="noreferrer noopener">
                  Previous portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-base">
          <span>© 2026 Michael Oladoye. All rights reserved.</span>
          <ThemeSwitch />
          <span>Made between Ibadan and Saint Petersburg.</span>
        </div>
      </div>
    </footer>
  )
}
