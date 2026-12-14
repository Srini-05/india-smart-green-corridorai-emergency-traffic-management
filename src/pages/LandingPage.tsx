import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Activity, ArrowRight, BrainCircuit, Cross, Radio, Route, ShieldCheck,
  Siren, Wifi, Cpu, Satellite, Network, LockKeyhole,
} from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()
  const steps = ['Emergency dispatch', 'Hospital & priority', 'Secure GPS / V2X', 'AI route & ETA', 'Authentication', 'Signals prepare', 'Police, drivers & hospital alert', 'Restore normal operations']
  const technologies = [
    [BrainCircuit, 'Artificial Intelligence', 'Route and priority decisions'],
    [Cpu, 'Internet of Things', 'Connected signal infrastructure'],
    [Satellite, 'GPS', 'Vehicle position and ETA'],
    [Wifi, '5G / C-V2X', 'Low-latency communication'],
    [Radio, 'DSRC & MQTT', 'Direct and brokered messaging'],
    [LockKeyhole, 'Digital Security', 'Signatures and certificates'],
  ]

  return (
    <div className="landing">
      <nav className="landing-nav">
        <button className="landing-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="brand-mark"><Siren size={21} /></div>
          <div><strong>INDIA SMART GREEN CORRIDOR</strong><span>AI Emergency Traffic Management</span></div>
        </button>
        <div className="landing-links">
          <button onClick={() => document.getElementById('innovation')?.scrollIntoView({ behavior: 'smooth' })}>Innovation</button>
          <button onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>How it works</button>
          <button onClick={() => document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' })}>Impact</button>
        </div>
        <button className="primary-btn" onClick={() => navigate('/command')}>Launch Command Centre <ArrowRight size={16} /></button>
      </nav>

      <section className="landing-hero">
        <div className="hero-grid" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="demo-pill"><span /> DEMONSTRATION PLATFORM • SIMULATED DATA</div>
          <h1>Clearing the Way for <em>Every Life-Saving Journey.</em></h1>
          <p>An AI-powered emergency traffic coordination platform designed to create secure, intelligent green corridors across Indian cities.</p>
          <div className="hero-actions">
            <button className="primary-btn large" onClick={() => navigate('/command')}>Launch Command Centre <ArrowRight size={18} /></button>
            <button className="secondary-btn large" onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>Explore How It Works</button>
          </div>
          <div className="hero-trust">
            <span><ShieldCheck size={16} /> Secure authentication</span>
            <span><Network size={16} /> Online / V2X fallback</span>
            <span><Activity size={16} /> Live demonstration</span>
          </div>
        </motion.div>

        <motion.div className="city-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }}>
          <div className="city-sky"><div className="sky-grid" /></div>
          <div className="road road-main"><div className="road-line" /></div>
          <div className="road road-side"><div className="road-line" /></div>
          {[1, 2, 3, 4].map((item) => <div key={item} className={`junction junction-${item}`}><i /><i /><i /></div>)}
          <div className="ambulance-motion"><div className="ambulance-icon"><Cross size={18} /><span>AMB-001</span></div></div>
          <div className="route-drawing" />
          <div className="hospital-marker"><Cross size={18} /><span>Hospital</span></div>
          <div className="vehicle-v vehicle-1">●</div><div className="vehicle-v vehicle-2">●</div>
          <div className="floating-card card-1"><div className="float-icon red"><Siren size={15} /></div><div><strong>Emergency Detected</strong><span>AMB-001 • Verified</span></div></div>
          <div className="floating-card card-2"><div className="float-icon blue"><BrainCircuit size={15} /></div><div><strong>AI Route Active</strong><span>ETA 08 minutes</span></div></div>
          <div className="floating-card card-3"><div className="float-icon green"><Route size={15} /></div><div><strong>4 Intersections</strong><span>Corridor coordinated</span></div></div>
          <div className="floating-card card-4"><div className="float-icon green"><ShieldCheck size={15} /></div><div><strong>Security Verified</strong><span>Mock authentication passed</span></div></div>
        </motion.div>
      </section>

      <section className="landing-section" id="innovation">
        <div className="section-heading"><span>01 • THE CHALLENGE</span><h2>Emergency delays are not just traffic problems.</h2></div>
        <div className="problem-grid">
          {[
            ['Emergency traffic congestion', 'Ambulances lose critical time waiting behind mixed traffic.'],
            ['Independent signals', 'Junctions operate without awareness of the arriving route.'],
            ['Limited coordination', 'Police, hospitals and drivers receive fragmented information.'],
            ['Internet dependency', 'Connectivity loss can interrupt essential coordination.'],
          ].map(([title, text]) => (
            <motion.div className="problem-card" key={title} whileHover={{ y: -5 }}>
              <div className="problem-number">01</div><h3>{title}</h3><p>{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="landing-section innovation-band">
        <div className="section-heading"><span>02 • OUR INNOVATION</span><h2>One coordinated journey, across every connected system.</h2></div>
        <div className="innovation-content">
          <div className="innovation-map"><div className="radar-ring"><div className="radar-core"><Siren size={30} /></div></div><div className="radar-line" /></div>
          <div className="innovation-list">
            {['Detect and authenticate an authorised emergency vehicle', 'Predict a safe, congestion-aware route and ETA', 'Coordinate upcoming traffic signals', 'Notify police, hospitals and connected vehicles', 'Restore normal signal operation after passage'].map((text, index) => (
              <motion.div key={text} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="innovation-item"><b>{String(index + 1).padStart(2, '0')}</b><span>{text}</span></motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section" id="how">
        <div className="section-heading"><span>03 • HOW IT WORKS</span><h2>Eight steps. One connected green corridor.</h2></div>
        <div className="workflow">
          {steps.map((step, index) => (
            <motion.div className="workflow-step" key={step} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <div className="step-index">{index + 1}</div><div className="step-dot" /><strong>{step}</strong>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="landing-section technology-section">
        <div className="section-heading"><span>04 • KEY TECHNOLOGIES</span><h2>Built for coordination, resilience and trust.</h2></div>
        <div className="technology-grid">
          {technologies.map(([Icon, title, text]) => {
            const TechIcon = Icon as typeof BrainCircuit
            return <motion.div className="technology-card" key={String(title)} whileHover={{ y: -6 }}><TechIcon size={28} /><h3>{String(title)}</h3><p>{String(text)}</p></motion.div>
          })}
        </div>
      </section>

      <section className="landing-section impact-section" id="impact">
        <div className="section-heading"><span>05 • DEMONSTRATION IMPACT</span><h2>What the simulation can demonstrate.</h2></div>
        <div className="impact-grid">
          {[['8 min', 'Simulated ETA'], ['4', 'Coordinated intersections'], ['24 sec', 'Signal preparation time'], ['99.9%', 'Communication design target']].map(([value, label]) => (
            <div className="impact-card" key={label}><strong>{value}</strong><span>{label}</span><small>Simulated / illustrative only</small></div>
          ))}
        </div>
        <p className="impact-disclaimer">These values demonstrate platform behaviour only and are not verified real-world outcomes.</p>
      </section>

      <footer className="landing-footer">
        <div className="footer-brand"><div className="brand-mark"><Siren size={20} /></div><div><strong>INDIA SMART GREEN CORRIDOR</strong><span>Secure AI-Based Emergency Traffic Management</span></div></div>
        <div className="footer-links"><button onClick={() => navigate('/architecture')}>Architecture</button><button onClick={() => navigate('/about')}>About the invention</button><button onClick={() => navigate('/analytics')}>Demo analytics</button></div>
        <p>This platform is a proposed-invention demonstration, not a deployed government traffic system. <br />Fictional data is used throughout. No real traffic infrastructure is controlled.</p>
        <div className="made-by">Made by Srinivasan</div>
      </footer>
    </div>
  )
}
