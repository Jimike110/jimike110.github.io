import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Cursor } from './components/effects/Cursor'
import { Grain } from './components/effects/Grain'
import { ProgressBar } from './components/effects/ProgressBar'
import { SmoothScroll } from './components/effects/SmoothScroll'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import { scrollToTop } from './lib/scroll'
import { About } from './pages/About'
import { Archive } from './pages/Archive'
import { Contact } from './pages/Contact'
import { Experience } from './pages/Experience'
import { Home } from './pages/Home'
import { Note } from './pages/Note'
import { Notes } from './pages/Notes'
import { NotFound } from './pages/NotFound'
import { Project } from './pages/Project'
import { Resume } from './pages/Resume'
import { Services } from './pages/Services'
import { Work } from './pages/Work'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      }, 60)
      return
    }
    scrollToTop(true)
  }, [pathname, hash])

  return null
}

export default function App() {
  const location = useLocation()
  useRevealOnScroll()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SmoothScroll />
      <Grain />
      <ProgressBar />
      <Cursor />
      <Header />
      <ScrollManager />
      <div className="route" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/services" element={<Services />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/:slug" element={<Note />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/ru/resume" element={<Resume locale="ru" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}
