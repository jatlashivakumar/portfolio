import { Component, lazy, Suspense, useSyncExternalStore } from 'react'
import { MotionConfig } from 'framer-motion'
import Cursor from './components/Cursor'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

const ThreeScene = lazy(() => import('./components/ThreeScene'))
const desktopMotion = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function subscribeToDesktopMotion(callback) {
  const media = window.matchMedia(desktopMotion)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function allowsDesktopMotion() {
  return window.matchMedia(desktopMotion).matches
}

class SceneBoundary extends Component {
  state = { unavailable: false }

  static getDerivedStateFromError() {
    return { unavailable: true }
  }

  render() {
    return this.state.unavailable ? null : this.props.children
  }
}

export default function App() {
  const showDesktopMotion = useSyncExternalStore(subscribeToDesktopMotion, allowsDesktopMotion)
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {showDesktopMotion && (
        <>
          <Cursor />
          <SceneBoundary>
            <Suspense fallback={null}><ThreeScene /></Suspense>
          </SceneBoundary>
        </>
      )}
      <NavBar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </MotionConfig>
  )
}
