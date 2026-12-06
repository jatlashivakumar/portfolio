import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Layout from './Layout'

const TECHS = [
  'React.js.',
  'TypeScript.',
  'Node.js.',
  'Express.js.',
  'PostgreSQL.',
  'MongoDB.',
  'Redis.',
  'Docker.',
]

function RotatingWord() {
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reducedMotion) return
    let timeout
    const interval = setInterval(() => {
      setVisible(false)
      timeout = setTimeout(() => {
        setIndex(current => (current + 1) % TECHS.length)
        setVisible(true)
      }, 250)
    }, 2600)
    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [reducedMotion])

  return (
    <span
      style={{
        color: '#00e5ff',
        display: 'inline-block',
        transition: 'opacity .35s, transform .35s',
        opacity: reducedMotion || visible ? 1 : 0,
        transform: reducedMotion || visible ? 'translateY(0)' : 'translateY(6px)',
      }}
    >
      {TECHS[index]}
    </span>
  )
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

const stats = [
  ['3', 'Years Experience'],
  ['8+', 'Enterprise Modules'],
  ['40%', 'Load Time Reduction'],
  ['1,000+', 'Supply Chain Users'],
]

export default function Hero() {
  const reducedMotion = useReducedMotion()
  return (
    <section id="home" tabIndex={-1} className="relative flex items-center">
      <div className="hero-art" aria-hidden="true"><span /><span /><span /></div>
      <Layout className="w-full"> 
        <motion.div variants={stagger} initial={reducedMotion ? false : 'hidden'} animate="show">
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-2.5 mb-8"
            style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: '#00e5ff', letterSpacing: '.2em', textTransform: 'uppercase' }}
          >
            <span style={{ width: 28, height: 1, background: '#00e5ff', display: 'block', flexShrink: 0 }} />
            Full Stack Developer · Hyderabad, India
          </motion.div>

          <motion.h1 variants={fadeUp} className="hero-title">
            Jatla<br /><span>Shivakumar</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="font-semibold mb-5" style={{ fontFamily: 'var(--display)', fontSize: 'clamp(1.2rem,2.5vw,1.9rem)', color: 'rgba(238,240,255,0.6)' }}>
            Building scalable applications with <RotatingWord />
          </motion.p>

          <motion.p variants={fadeUp} className="leading-relaxed mb-10 max-w-xl" style={{ fontSize: '1.02rem', color: 'rgba(238,240,255,0.6)' }}>
            Full Stack Developer with <strong style={{ color: '#eef0ff' }}>3 years of experience</strong>, including an internship, building enterprise and government applications. Experienced in <strong style={{ color: '#00e5ff' }}>React, TypeScript, Node.js, Express, PostgreSQL and MongoDB</strong>, with hands-on work across REST APIs, authentication, role-based access control and DevOps. Currently at <strong style={{ color: '#00e5ff' }}>Real Variable Digital Asset Services</strong>.
          </motion.p>

          <motion.div variants={fadeUp} className="hero-actions">
            <a href="#projects">View My Projects <span aria-hidden="true">↓</span></a>
            <a href="#contact">Get In Touch <span aria-hidden="true">↗</span></a>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.06)', maxWidth: 680 }}>
            {stats.map(([value, label]) => (
              <div key={label} className="py-5 px-4 text-center" style={{ background: '#07070f' }}>
                <div className="font-bold leading-none mb-1.5" style={{ fontFamily: 'var(--display)', fontSize: '1.55rem', color: '#eef0ff' }}>{value}</div>
                <div className="uppercase tracking-widest" style={{ fontFamily: 'var(--mono)', fontSize: '.66rem', color: '#afb8cd' }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Layout>
    </section>
  )
}
