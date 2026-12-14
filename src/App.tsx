import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity, Ambulance, Bell, BrainCircuit, CarFront, ChevronDown,
  Hospital, Info, LayoutDashboard, LockKeyhole, Map,
  Menu, Network, Radio, Route as RouteIcon, Shield, Siren, TrafficCone, TrendingUp, Mic,
  Wifi, X,
} from 'lucide-react'
import { navSections } from './data/mockData'
import { useSimulationStore } from './store/simulationStore'
import LandingPage from './pages/LandingPage'
import CommandCentre from './pages/CommandCentre'
import OperationsPages from './pages/OperationsPages'
import './App.css'

const iconMap: Record<string, typeof LayoutDashboard> = {
  layout: LayoutDashboard, ambulance: Ambulance, map: Map, route: RouteIcon, traffic: TrafficCone,
  shield: Shield, hospital: Hospital, car: CarFront, brain: BrainCircuit, activity: Activity,
  lock: LockKeyhole, radio: Radio, chart: TrendingUp, network: Network, info: Info,
}

function Shell() {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [cityOpen, setCityOpen] = useState(false)
  const [notificationCount, setNotificationCount] = useState(4)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ Operations: true, Coordination: true, Infrastructure: true })
  const [clock, setClock] = useState(new Date())
  const communication = useSimulationStore((state) => state.communication)
  const status = useSimulationStore((state) => state.status)
  const city = useSimulationStore((state) => state.city)
  const role = useSimulationStore((state) => state.role)
  const language = useSimulationStore((state) => state.language)
  const setCity = useSimulationStore((state) => state.setCity)
  const setRole = useSimulationStore((state) => state.setRole)
  const setLanguage = useSimulationStore((state) => state.setLanguage)

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => setSidebarOpen(false), [location.pathname])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return
      if (event.key.toLowerCase() === 's') useSimulationStore.getState().start()
      if (event.key.toLowerCase() === 'p') useSimulationStore.getState().pause()
      if (event.key.toLowerCase() === 'r') useSimulationStore.getState().restart()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (location.pathname === '/') return <LandingPage />

  const ist = clock.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const date = clock.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand" onClick={() => navigate('/')}>
          <div className="brand-mark"><Siren size={21} /></div>
          <div><strong>GREEN CORRIDOR</strong><span>Smart Traffic AI</span></div>
          <button className="icon-btn sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          {navSections.map((section) => (
            <div className="nav-section" key={section.label}>
              <button className="nav-section-title" onClick={() => setExpanded((value) => ({ ...value, [section.label]: !value[section.label] }))}>
                <span>{section.label}</span><ChevronDown size={14} className={expanded[section.label] ? 'rotated' : ''} />
              </button>
              <AnimatePresence initial={false}>
                {expanded[section.label] && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="nav-links">
                    {section.items.map((item) => {
                      const Icon = iconMap[item.icon] || LayoutDashboard
                      return (
                        <NavLink key={item.path + item.label} to={item.path} className={({ isActive }) => `nav-link ${isActive && location.pathname === item.path ? 'active' : ''}`}>
                          <Icon size={17} /><span>{item.label}</span>
                        </NavLink>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="live-dot" />
          <div><strong>{status === 'running' ? 'Simulation Live' : 'System Operational'}</strong><span>All core services healthy</span></div>
        </div>
        <div className="made-by-sidebar">Made by Srinivasan</div>
      </aside>
      {sidebarOpen && <button className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}

      <div className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          <button className="city-select" onClick={() => setCityOpen((value) => !value)}>
            <Map size={16} /><strong>{city}</strong><span>{city === 'Chennai' ? 'Tamil Nadu, India' : 'Multi-city demo'}</span><ChevronDown size={14} />
          </button>
          <div className="clock"><strong>{ist} IST</strong><span>{date}</span></div>
          <div className="topbar-actions">
            <div className="system-status"><span className="status-dot" />Operational</div>
            <div className={`comm-status ${communication}`}><Wifi size={15} /><span>{communication === 'online' ? 'Online' : 'Offline V2X'}</span></div>
            <button className="icon-btn" title="Voice status announcement" aria-label="Voice status announcement" onClick={() => {
              if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel()
                window.speechSynthesis.speak(new SpeechSynthesisUtterance(`Green corridor status: ${status}. Communication is ${communication}.`))
              }
            }}><Mic size={16} /></button>
            <button className="icon-btn notification-btn" onClick={() => { setNotificationsOpen((value) => !value); if (!notificationsOpen) setNotificationCount(0) }} aria-label="Notifications"><Bell size={18} />{notificationCount > 0 && <b>{notificationCount}</b>}</button>
            <button className="profile-btn" onClick={() => setProfileOpen((value) => !value)}><div className="avatar">{role.split(' ').map((word) => word[0]).join('').slice(0, 2)}</div><div><strong>{role}</strong><span>Demo Operator • {language}</span></div><ChevronDown size={14} /></button>
          </div>
        </header>
        <AnimatePresence>
          {notificationsOpen && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="notification-popover">
              <div className="popover-head"><strong>Notification centre</strong><button onClick={() => setNotificationsOpen(false)}><X size={15} /></button></div>
              <div className="notice"><div className="notice-icon green"><Ambulance size={15} /></div><div><strong>Corridor CHN-101 active</strong><span>AMB-001 • Just now</span></div></div>
              <div className="notice"><div className="notice-icon amber"><TrafficCone size={15} /></div><div><strong>Congestion detected</strong><span>T. Nagar • 2 min ago</span></div></div>
              <div className="notice"><div className="notice-icon blue"><Shield size={15} /></div><div><strong>Security check passed</strong><span>Certificate validation • 3 min ago</span></div></div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {profileOpen && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="profile-popover">
              <strong>Demo role and language</strong><span>Local account • No authentication credentials used</span>
              <label className="popover-label">Role
                <select value={role} onChange={(event) => setRole(event.target.value as typeof role)}>
                  {(['Traffic Administrator', 'Police Coordinator', 'Hospital Coordinator', 'Vehicle Operator'] as const).map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="popover-label">Language
                <select value={language} onChange={(event) => setLanguage(event.target.value as 'English' | 'Tamil')}>
                  <option>English</option><option>Tamil</option>
                </select>
              </label>
              <button onClick={() => setProfileOpen(false)}>Apply preferences</button>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {cityOpen && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="city-popover">
              <div className="popover-head"><strong>Select demonstration city</strong><button onClick={() => setCityOpen(false)}><X size={15} /></button></div>
              {(['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli'] as const).map((item) => (
                <button className={city === item ? 'active' : ''} key={item} onClick={() => { setCity(item); setCityOpen(false) }}>
                  <Map size={14} /><span><strong>{item}</strong><small>{item === 'Chennai' ? 'Tamil Nadu • 4 intersections' : 'Simulated city network'}</small></span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <main className="content">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className="page-motion">
              <Routes location={location}>
                <Route path="/command" element={<CommandCentre />} />
                <Route path="/vehicles" element={<OperationsPages page="vehicles" />} />
                <Route path="/corridors" element={<OperationsPages page="corridors" />} />
                <Route path="/signals" element={<OperationsPages page="signals" />} />
                <Route path="/police" element={<OperationsPages page="police" />} />
                <Route path="/hospitals" element={<OperationsPages page="hospitals" />} />
                <Route path="/connected" element={<OperationsPages page="connected" />} />
                <Route path="/intelligence" element={<OperationsPages page="intelligence" />} />
                <Route path="/health" element={<OperationsPages page="health" />} />
                <Route path="/security" element={<OperationsPages page="security" />} />
                <Route path="/communication" element={<OperationsPages page="communication" />} />
                <Route path="/analytics" element={<OperationsPages page="analytics" />} />
                <Route path="/architecture" element={<OperationsPages page="architecture" />} />
                <Route path="/about" element={<OperationsPages page="about" />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    const timer = window.setInterval(() => useSimulationStore.getState().tick(), 900)
    return () => window.clearInterval(timer)
  }, [])
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Shell />
    </BrowserRouter>
  )
}
