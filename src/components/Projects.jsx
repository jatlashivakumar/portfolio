import { useState } from 'react'
import { motion } from 'framer-motion'
import Layout from './Layout'

const C = [
  {bg:'rgba(34,96,255,0.12)',text:'#6699ff',border:'rgba(34,96,255,0.22)'},
  {bg:'rgba(0,229,255,0.08)',text:'#00e5ff',border:'rgba(0,229,255,0.18)'},
  {bg:'rgba(124,58,237,0.12)',text:'#a78bfa',border:'rgba(124,58,237,0.22)'},
  {bg:'rgba(255,107,43,0.1)',text:'#ff6b2b',border:'rgba(255,107,43,0.22)'},
  {bg:'rgba(34,197,94,0.08)',text:'#4ade80',border:'rgba(34,197,94,0.18)'},
]

const projects = [
  {
    id:'flowdesk', name:'FlowDesk', tag:'Enterprise Work OS · Linear / Jira-style',
    desc:'Full-stack TypeScript monorepo — PostgreSQL + Prisma, Redis + BullMQ real-time workers, typed Socket.IO events, optimistic concurrency control, cursor pagination, JWT rotation, AWS S3 presigned uploads. Containerised with Docker Compose and served behind Nginx. GitHub Actions runs lint, type checks, builds and Docker image pushes on pull requests.',
    techs:['React.js','TypeScript','Node.js','PostgreSQL','Prisma','Redis','BullMQ','Socket.IO','AWS S3','Docker','Nginx','GitHub Actions'],
    ci:[ 0,1,2,3,4,0,1,2,3,4,0,1],
    github:'https://github.com/jatlashivakumar/flowdesk-collaborative-platform',
    color:'#00e5ff', visual:'flowdesk', featured:true
  },
  {
    id:'nexus', name:'Nexus', tag:'Large-Scale Full-Stack Platform',
    desc:'Production-grade distributed platform engineered end-to-end — microservice architecture, real-time data pipelines, and a high-performance React frontend. Every layer built for scale and reliability.',
    techs:['React','Node.js','PostgreSQL','Redis','TypeScript'],
    ci:[0,1,2,3,4],
    github:'https://github.com/jatlashivakumar/Nexus-Social-Media',
    color:'#2260ff', visual:'nexus', featured:true
  },
  
{
  id: 'stellar-mission',
  name: 'Stellar Mission Control',
  tag: 'Satellite Operations & Telemetry Dashboard',

  desc: 'An interactive satellite operations dashboard featuring 3D Earth visualization, satellite fleet monitoring, simulated telemetry updates, mission event tracking and an interactive rule-based mission assistant.',

  techs: [
    'Next.js',
    'React',
    'TypeScript',
    'Three.js',
    'React Three Fiber',
    'Tailwind CSS',
    'Framer Motion',
    'GSAP',
    'Lenis'
  ],

  ci: [0, 1, 2, 3, 4, 0, 1, 2, 3],

    github:'https://github.com/jatlashivakumar/Stellar_Mission_Control',

  color: '#06b6d4',
  visual: 'stellar',
  featured: true
},


]

function FlowdeskVis() {
  return (
    <div className="w-full h-full flex items-center justify-center relative" style={{background:'radial-gradient(ellipse at 50% 50%,rgba(0,229,255,.12),transparent 70%)'}}>
      <div className="relative flex gap-3 items-end">
        {[['#2260ff','To Do',3],['#00e5ff','In Progress',2],['#4ade80','Done',4]].map(([color,label,count])=>(
          <div key={label} className="flex flex-col gap-1.5">
            <div style={{fontFamily:'var(--mono)',fontSize:'.55rem',color:'rgba(238,240,255,0.4)',textTransform:'uppercase',letterSpacing:'.08em',marginBottom:4}}>{label}</div>
            {Array.from({length:count}).map((_,i)=>(
              <div key={i} className="rounded-md" style={{width:60,height:20,background:`${color}20`,border:`1px solid ${color}40`}}/>
            ))}
          </div>
        ))}
        <div className="absolute -top-3 -right-3 rounded-full" style={{width:10,height:10,background:'#00e5ff',boxShadow:'0 0 12px #00e5ff',animation:'pulseRing 2s ease-out infinite'}}/>
      </div>
    </div>
  )
}
function NexusVis() {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{background:'radial-gradient(ellipse at 60% 40%,rgba(34,96,255,.18),transparent 70%)'}}>
      <div className="relative" style={{width:110,height:110}}>
        <div className="absolute inset-0 rounded-full" style={{background:'conic-gradient(from 0deg,#2260ff,#00e5ff,#2260ff)',animation:'spinSlow 4s linear infinite',boxShadow:'0 0 50px rgba(34,96,255,.5)'}}/>
        <div className="absolute rounded-full" style={{inset:10,background:'#0c0c1a'}}/>
        <div className="absolute rounded-full" style={{inset:22,background:'radial-gradient(circle,rgba(34,96,255,.5),transparent)'}}/>
      </div>
    </div>
  )
}
function StellarVis() {
  return (
    <div className="stellar-visual">
      <span className="stellar-planet" />
      <span className="stellar-orbit"><span /></span>
      <span className="stellar-orbit"><span /></span>
    </div>
  )
}
function GridVis({color}) {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{background:`radial-gradient(ellipse,${color}18,transparent 70%)`}}>
      <svg width="60" height="60" viewBox="0 0 64 64" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="4" stroke={color} strokeWidth="1.5" opacity=".8"/>
        <rect x="36" y="4" width="24" height="24" rx="4" stroke={color} strokeWidth="1.5" opacity=".4"/>
        <rect x="4" y="36" width="24" height="24" rx="4" stroke={color} strokeWidth="1.5" opacity=".4"/>
        <rect x="36" y="36" width="24" height="24" rx="4" stroke={color} strokeWidth="1.5" opacity=".8"/>
      </svg>
    </div>
  )
}

function Card({ p, index }) {
  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .35, delay: Math.min(index, 4) * .045 }}
      className="project-card"
      style={{ '--project-accent': p.color }}
    >
      <div className="project-visual" aria-hidden="true">
        {p.visual==='flowdesk'?<FlowdeskVis/>:p.visual==='nexus'?<NexusVis/>:p.visual==='stellar'?<StellarVis/>:<GridVis color={p.color}/>}
      </div>
      <div className="project-body">
        <h3 className="project-title">{p.name}</h3>
        <p className="project-tag">{p.tag}</p>
        <p className="leading-[1.65] mb-5 text-sm">{p.desc}</p>
        <ul className="flex flex-wrap gap-1.5 mb-5" aria-label="Technologies">
          {p.techs.map((technology, index) => {
            const color = C[p.ci[index] ?? index % C.length]
            return (
              <li key={technology} className="project-chip" style={{ background: color.bg, color: color.text, borderColor: color.border }}>
                {technology}
              </li>
            )
          })}
        </ul>
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`${p.name} on GitHub`}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter,setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const terms = query.trim().toLowerCase().split(/\s+/)
  const list = projects.filter(project => {
    const searchable = [project.name, project.tag, project.desc, ...project.techs].join(' ').toLowerCase()
    return (filter === 'All' || project.featured) && terms.every(term => searchable.includes(term))
  })
  return (
    <section id="projects" tabIndex={-1} className="py-32 mt-8">
      <Layout>
        <motion.div initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.8}} className="mb-16">
          <div className="flex items-center gap-2.5 mb-4" style={{fontFamily:'var(--mono)',fontSize:'.68rem',color:'#00e5ff',letterSpacing:'.2em',textTransform:'uppercase'}}>
            <span style={{width:28,height:1,background:'#00e5ff',display:'block',flexShrink:0}}/>Selected Work
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-bold leading-tight" style={{fontFamily:'var(--display)',fontSize:'clamp(2rem,4vw,3.2rem)',letterSpacing:'-0.04em',color:'#eef0ff'}}>
              Projects that<br/><span className="grad-text">push limits.</span>
            </h2>
            <div className="project-tools" role="group" aria-label="Filter projects">
              <input type="search" aria-label="Search projects" placeholder="Search projects or tech" value={query} onChange={event => setQuery(event.target.value)} />
              {['All','Featured'].map(f=>(
                <button key={f} type="button" aria-pressed={filter === f} onClick={()=>setFilter(f)} className="px-4 py-2 rounded-full font-medium transition-all duration-200"
                  style={{fontFamily:'var(--display)',fontSize:'.78rem',background:filter===f?'#2260ff':'transparent',color:filter===f?'#fff':'rgba(238,240,255,0.6)',border:`1px solid ${filter===f?'#2260ff':'rgba(255,255,255,0.06)'}`}}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
        <p role="status" className="mb-4 text-sm text-slate-300">
          {list.length === 1 ? '1 project' : `${list.length} projects`}
        </p>
        {list.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {list.map((project, index) => <Card key={project.id} p={project} index={index} />)}
          </div>
        ) : (
          <div className="project-card p-6">
            <p>No projects match your search.</p>
            <button type="button" className="mt-3 self-start underline" onClick={() => {
              setQuery('')
              setFilter('All')
            }}>Clear filters</button>
          </div>
        )}
      </Layout>
    </section>
  )
}
