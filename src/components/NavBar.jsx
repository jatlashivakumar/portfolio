import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import Layout from './Layout'
import { resumeUrl } from '../resume'

const links = ['Home', 'About', 'Projects', 'Experience', 'Contact']
const sectionId = label => label.toLowerCase()

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const toggle = useRef(null)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    let frame = 0
    const sections = links.map(label => document.getElementById(sectionId(label)))
    const sync = () => {
      frame = 0
      const marker = window.innerHeight * 0.32
      const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker)
      const atBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? links.at(-1) : links[Math.max(index, 0)])
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync)
    }
    sync()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <nav className="site-nav" aria-label="Portfolio" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
      <Layout className="nav-inner">
        <a className="nav-brand" href="#home" onClick={() => setOpen(false)} aria-label="Jatla Shivakumar, home">JS<span>.</span></a>
        <button ref={toggle} className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-links" onClick={() => setOpen(value => !value)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="site-links" className="nav-links" data-open={open}>
          {links.map(label => (
            <li key={label}>
              <a href={`#${sectionId(label)}`} aria-current={active === label ? 'location' : undefined} onClick={event => {
                if (open && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                  document.getElementById(sectionId(label)).focus({ preventScroll: true })
                  setOpen(false)
                }
              }}>{label}</a>
            </li>
          ))}
          <li><a className="nav-resume" href={resumeUrl} target="_blank" rel="noopener">Résumé <span aria-hidden="true">↗</span></a></li>
        </ul>
      </Layout>
      <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    </nav>
  )
}
