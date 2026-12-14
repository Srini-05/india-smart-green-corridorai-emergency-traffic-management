import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Activity, Ambulance, ArrowDownToLine, BrainCircuit, Building2, Check, ChevronRight,
  CircleGauge, CloudOff, Download, Filter, Hospital, LockKeyhole, Network, Pause,
  Play, Plus, Radio, RotateCcw, Shield, ShieldCheck, Siren, Square, TrafficCone, Wifi,
  X, Zap,
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid,   ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { signals, vehicles } from '../data/mockData'
import { useSimulationStore } from '../store/simulationStore'

type PageType = 'vehicles' | 'corridors' | 'signals' | 'police' | 'hospitals' | 'connected' | 'intelligence' | 'health' | 'security' | 'communication' | 'analytics' | 'architecture' | 'about'

function PageHeader({ eyebrow, title, subtitle, action }: { eyebrow: string; title: string; subtitle: string; action?: ReactNode }) {
  return <div className="page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="page-subtitle">{subtitle}</p></div>{action}</div>
}

function Stat({ label, value, icon: Icon, tone = 'blue', note }: { label: string; value: string | number; icon: typeof Activity; tone?: string; note?: string }) {
  return <div className={`module-stat ${tone}`}><div className="metric-icon"><Icon size={18} /></div><div><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</div></div>
}

function VehiclesPage() {
  const [filter, setFilter] = useState('All vehicles')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(false)
  const [view, setView] = useState<'table' | 'cards'>('table')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({ id: 'AMB-004', reg: 'TN 09 EM 4401', location: 'T. Nagar', hospital: 'Government General Hospital', priority: 'Critical', communication: 'Online' })
  const [formError, setFormError] = useState('')
  const store = useSimulationStore()
  const filtered = useMemo(() => vehicles.filter((vehicle) => {
    const matchesFilter = filter === 'All vehicles'
      || (filter === 'Active' ? vehicle.status === 'Active'
        : filter === 'In transit' ? vehicle.status === 'In transit'
          : filter === 'Emergency' ? vehicle.priority === 'Critical'
            : filter === 'Offline' ? vehicle.status === 'Offline'
              : true)
    const matchesSearch = `${vehicle.id} ${vehicle.reg} ${vehicle.location} ${vehicle.hospital}`.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  }), [filter, search])
  return (
    <div className="module-page">
      <PageHeader eyebrow="FLEET OPERATIONS" title="Emergency Vehicles" subtitle="Authorised demonstration vehicles and live operational status."
        action={<div className="header-actions"><button className="secondary-btn" onClick={() => setView(view === 'table' ? 'cards' : 'table')}>{view === 'table' ? 'Card view' : 'Table view'}</button><button className="primary-btn" onClick={() => setModal(true)}><Plus size={16} /> Add Emergency Vehicle</button></div>} />
      <div className="module-stats"><Stat label="Active vehicles" value={3} icon={Ambulance} tone="red" /><Stat label="In transit" value={2} icon={Radio} tone="cyan" /><Stat label="Critical priority" value={1} icon={Siren} tone="amber" /><Stat label="Authenticated" value={2} icon={ShieldCheck} tone="green" /></div>
      <div className="toolbar">
        <div className="filter-tabs">{['All vehicles', 'Active', 'In transit', 'Emergency', 'Completed', 'Offline'].map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="vehicle-toolbar-actions"><input className="module-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search vehicle, route or hospital" /><button className={`control-btn ${filtersOpen ? 'primary' : ''}`} onClick={() => setFiltersOpen((value) => !value)}><Filter size={15} /> Filters</button></div>
      </div>
      {filtersOpen && <div className="filter-panel"><strong>Quick filters</strong><button onClick={() => { setFilter('Emergency'); setFiltersOpen(false) }}>Emergency priority</button><button onClick={() => { setFilter('Completed'); setFiltersOpen(false) }}>Completed</button><button onClick={() => { setSearch('Government'); setFiltersOpen(false) }}>Hospital destination</button><button onClick={() => { setFilter('All vehicles'); setSearch(''); setFiltersOpen(false) }}>Clear filters</button></div>}
      {toast && <motion.div className="toast" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>{toast}</motion.div>}
      {view === 'table' ? (
        <div className="data-table-wrap"><table className="data-table"><thead><tr><th>Vehicle</th><th>Status</th><th>Location</th><th>Speed</th><th>Destination</th><th>Priority</th><th>ETA</th><th>Authentication</th></tr></thead><tbody>
          {filtered.map((vehicle) => <tr key={vehicle.id}><td><label className="vehicle-select"><input type="checkbox" checked={store.selectedVehicles.includes(vehicle.id)} onChange={() => store.toggleVehicle(vehicle.id)} /><strong>{vehicle.id}</strong></label><span>{vehicle.reg}</span></td><td><span className={`status-pill ${vehicle.status === 'Offline' ? 'grey' : 'green'}`}>{vehicle.status}</span></td><td><strong>{vehicle.location}</strong><span>{vehicle.coords}</span></td><td>{vehicle.speed} km/h</td><td>{vehicle.hospital}</td><td><span className={`priority-pill ${vehicle.priority.toLowerCase()}`}>{vehicle.priority}</span></td><td>{vehicle.eta}</td><td><span className="verified"><ShieldCheck size={14} /> {vehicle.auth}</span></td></tr>)}
        </tbody></table></div>
      ) : (
        <div className="vehicle-card-grid">{filtered.map((vehicle) => <motion.div className="vehicle-card" key={vehicle.id} whileHover={{ y: -4 }}><div className="vehicle-card-head"><div className="vehicle-icon"><Ambulance size={20} /></div><div><strong>{vehicle.id}</strong><span>{vehicle.reg}</span></div><span className={`priority-pill ${vehicle.priority.toLowerCase()}`}>{vehicle.priority}</span></div><div className="vehicle-detail"><span>Location</span><strong>{vehicle.location}</strong></div><div className="vehicle-detail-grid"><div><span>Speed</span><strong>{vehicle.speed} km/h</strong></div><div><span>ETA</span><strong>{vehicle.eta}</strong></div></div><button className="secondary-btn full" onClick={() => store.start()}>Start Emergency Simulation</button></motion.div>)}</div>
      )}
      <button className="primary-btn floating-start" onClick={store.start}><Siren size={16} /> Start Emergency Simulation</button>
      {modal && <div className="modal-backdrop" onClick={() => setModal(false)}><motion.div className="modal" role="dialog" aria-modal="true" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()}><div className="modal-head"><div><span className="eyebrow">NEW DEMONSTRATION VEHICLE</span><h2>Add Emergency Vehicle</h2></div><button className="icon-btn" onClick={() => setModal(false)} aria-label="Close add vehicle dialog"><X size={18} /></button></div>
        <form onSubmit={(event) => {
          event.preventDefault()
          if (!/^AMB-\d{3}$/.test(form.id.trim())) { setFormError('Ambulance ID must use format AMB-123.'); return }
          if (!/^TN\s+\d{2}\s+[A-Z]+\s+\d{4}$/i.test(form.reg.trim())) { setFormError('Enter a valid fictional registration number.'); return }
          store.setPriority(form.priority as 'Critical' | 'High' | 'Standard')
          if (form.communication === 'Offline') store.setCommunication('offline')
          store.toggleVehicle(form.id)
          setToast(`${form.id} added to the demonstration fleet`)
          setFormError('')
          setModal(false)
          window.setTimeout(() => setToast(''), 2600)
        }}>
          <div className="form-grid">
            <label>Ambulance ID<input required value={form.id} onChange={(event) => setForm({ ...form, id: event.target.value.toUpperCase() })} /></label>
            <label>Registration<input required value={form.reg} onChange={(event) => setForm({ ...form, reg: event.target.value.toUpperCase() })} /></label>
            <label>Incident location<select value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })}><option>T. Nagar</option><option>Guindy</option><option>Adyar</option><option>Velachery</option></select></label>
            <label>Destination hospital<select value={form.hospital} onChange={(event) => setForm({ ...form, hospital: event.target.value })}><option>Government General Hospital</option><option>Government Kilpauk Medical College</option><option>Government Omandurar Medical College</option></select></label>
            <label>Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option>Critical</option><option>High</option><option>Standard</option></select></label>
            <label>Communication status<select value={form.communication} onChange={(event) => setForm({ ...form, communication: event.target.value })}><option>Online</option><option>Offline</option></select></label>
          </div>
          {formError && <div className="form-error">{formError}</div>}
          <div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="primary-btn"><Check size={16} /> Add vehicle</button></div>
        </form>
      </motion.div></div>}
    </div>
  )
}

function CorridorsPage() {
  const state = useSimulationStore()
  const routeName = `${state.city}: Anna Salai → Government General Hospital`
  const intersections = [
    { id: 'CHN-101', name: 'Cathedral Road', phase: 'Green', eta: '00:18', status: 'Prepared' },
    { id: 'CHN-102', name: 'T. Nagar / Mount Road', phase: 'Green', eta: '01:05', status: 'Preparing' },
    { id: 'CHN-103', name: 'Adyar Junction', phase: 'Red', eta: '02:10', status: 'Queued' },
    { id: 'CHN-104', name: 'Guindy Flyover', phase: 'Red', eta: '03:25', status: 'Queued' },
  ]
  return (
    <div className="module-page">
      <PageHeader eyebrow="CORE INNOVATION" title="AI Green Corridor" subtitle={`Four-intersection demonstration route in ${state.city}.`}
        action={<div className="simulation-controls"><button className="control-btn" onClick={() => state.saveRoute(routeName)}>Save route</button><button className="control-btn" onClick={() => window.print()}>Print report</button><button className="control-btn primary" onClick={state.status === 'paused' ? state.resume : state.start}><Play size={15} /> {state.status === 'running' ? 'Running' : 'Run'}</button><button className="control-btn" onClick={state.pause}><Pause size={15} /> Pause</button><button className="control-btn" onClick={state.restart}><RotateCcw size={15} /> Restart</button><button className="control-btn" onClick={state.stop}><Square size={15} /> Stop</button></div>} />
      {state.savedRoutes.length > 0 && <div className="saved-routes"><strong>Saved routes</strong>{state.savedRoutes.slice(0, 3).map((route) => <button key={route} onClick={() => useSimulationStore.getState().start()}>{route}</button>)}</div>}
      <div className="corridor-layout">
        <div className="route-summary panel"><div className="panel-heading"><div><h2>Predicted Route</h2><span>{state.city} • Anna Salai → Government General Hospital</span></div><span className="status-pill green">AI Selected</span></div><div className="route-stats"><div><span>Distance</span><strong>3.8 km</strong></div><div><span>Travel time</span><strong>{state.eta} min</strong></div><div><span>Intersections</span><strong>4</strong></div></div><div className="mini-route"><div className="mini-road"><div className="moving-ambulance" style={{ left: `${state.progress}%` }}><Siren size={16} /></div>{intersections.map((_, i) => <i key={i} style={{ left: `${18 + i * 21}%` }} />)}</div></div><div className="junction-3d"><div className="junction-road-h" /><div className="junction-road-v" /><div className="junction-car" /><div className="junction-light green" /><div className="junction-light red" /></div></div>
        <div className="corridor-sequence">
          {intersections.map((junction, index) => (
            <motion.div className={`junction-card ${junction.phase === 'Green' ? 'active' : ''}`} key={junction.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }}>
              <div className="junction-top"><div><span>JUNCTION {junction.id}</span><strong>{junction.name}</strong></div><div className="traffic-lights"><i className={junction.phase === 'Red' ? 'red-on' : ''} /><i className={junction.phase === 'Yellow' ? 'yellow-on' : ''} /><i className={junction.phase === 'Green' ? 'green-on' : ''} /></div></div>
              <div className="junction-meta"><div><span>Phase</span><strong>{junction.phase}</strong></div><div><span>Ambulance ETA</span><strong>{junction.eta}</strong></div><div><span>Status</span><strong className={junction.status === 'Prepared' ? 'green-text' : ''}>{junction.status}</strong></div></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SignalsPage() {
  const [selected, setSelected] = useState(signals[0])
  const [toast, setToast] = useState('')
  const simulate = (action: string) => { setToast(`${action} simulated for ${selected.id}`); window.setTimeout(() => setToast(''), 2200) }
  return (
    <div className="module-page">
      <PageHeader eyebrow="TRAFFIC INFRASTRUCTURE" title="Traffic Signal Management" subtitle="Demonstration signal controls and adaptive timing simulation."
        action={<button className="primary-btn" onClick={() => simulate('Normal cycle')}><RotateCcw size={16} /> Normal cycle</button>} />
      {toast && <motion.div className="toast" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>{toast}</motion.div>}
      <div className="signal-grid">{signals.map((signal) => <motion.button className={`signal-card ${selected.id === signal.id ? 'selected' : ''}`} key={signal.id} onClick={() => setSelected(signal)} whileHover={{ y: -3 }}><div className="signal-card-head"><div><span>{signal.id}</span><strong>{signal.name}</strong></div><div className="traffic-lights small"><i /><i /><i className={signal.phase === 'Green' ? 'green-on' : ''} /></div></div><div className="signal-meta"><div><span>Phase</span><strong>{signal.phase}</strong></div><div><span>Remaining</span><strong>{signal.time}s</strong></div><div><span>Density</span><strong>{signal.density}</strong></div></div><div className="signal-footer"><span className="verified"><Check size={13} /> Connected</span><span>{signal.health}</span></div></motion.button>)}</div>
      <div className="details-grid"><div className="panel detail-chart"><div className="panel-heading"><div><h2>{selected.id} Timing</h2><span>{selected.name}</span></div></div><ResponsiveContainer width="100%" height={230}><AreaChart data={[{ t: '00', g: 35, r: 55 }, { t: '10', g: 42, r: 48 }, { t: '20', g: 58, r: 38 }, { t: '30', g: 72, r: 28 }, { t: '40', g: 52, r: 42 }, { t: '50', g: 68, r: 32 }]}><defs><linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#19d5a3" stopOpacity={0.35}/><stop offset="95%" stopColor="#19d5a3" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#26394d" /><XAxis dataKey="t" stroke="#8290a3" /><YAxis stroke="#8290a3" /><Tooltip /><Area type="monotone" dataKey="g" stroke="#19d5a3" fill="url(#greenFill)" /><Area type="monotone" dataKey="r" stroke="#ef6464" fill="transparent" /></AreaChart></ResponsiveContainer></div><div className="panel detail-actions"><div className="panel-heading"><div><h2>Demo signal actions</h2><span>Does not control real infrastructure</span></div></div><div className="action-grid">{['Emergency green priority', 'Signal failure', 'Power failure', 'Heavy congestion', 'Restore signal'].map((action) => <button key={action} onClick={() => simulate(action)}>{action}<ChevronRight size={15} /></button>)}</div></div></div>
    </div>
  )
}

function CoordinationPage({ kind }: { kind: 'police' | 'hospitals' | 'connected' }) {
  const [ack, setAck] = useState(false)
  const [teamReady, setTeamReady] = useState(false)
  const [roadObstruction, setRoadObstruction] = useState(false)
  const [assistanceRequested, setAssistanceRequested] = useState(false)
  const [alertToast, setAlertToast] = useState('')
  const navigate = useNavigate()
  if (kind === 'police') return (
    <div className="module-page"><PageHeader eyebrow="POLICE OPERATIONS" title="Police Coordination" subtitle="Advance route awareness and on-road assistance for emergency corridors."
      action={<button className={`primary-btn ${ack ? 'acknowledged' : ''}`} onClick={() => { setAck(true); setAlertToast('Police acknowledgement recorded') }}><Check size={16} /> {ack ? 'Alert Acknowledged' : 'Acknowledge Alert'}</button>} />
      {alertToast && <motion.div className="toast" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>{alertToast}</motion.div>}
      <div className="module-stats"><Stat label="Active requests" value={2} icon={Siren} tone="red" /><Stat label="Acknowledged" value={ack ? 2 : 1} icon={ShieldCheck} tone="green" /><Stat label="Upcoming junction" value="C-104" icon={TrafficCone} tone="cyan" /><Stat label="Estimated arrival" value="45 sec" icon={Activity} tone="amber" /></div>
      <div className="coordination-grid"><div className="panel route-card"><div className="panel-heading"><h2>Emergency alert</h2></div><div className="police-alert"><Siren size={24} /><div><strong>Emergency ambulance approaching Junction C-104</strong><p>Estimated arrival: 45 seconds. Please facilitate safe traffic movement where operationally appropriate.</p></div></div><div className="route-meta"><div><span>Ambulance</span><strong>AMB-001</strong></div><div><span>Route</span><strong>Anna Salai → GGH</strong></div><div><span>Congestion</span><strong className={roadObstruction ? 'red-text' : 'amber-text'}>{roadObstruction ? 'Road obstruction reported' : 'Moderate'}</strong></div></div><div className="detail-actions-row"><button className={`secondary-btn ${assistanceRequested ? 'active' : ''}`} onClick={() => { setAssistanceRequested(true); setAlertToast('Assistance request recorded') }}>Mark assistance required</button><button className={`secondary-btn ${roadObstruction ? 'active' : ''}`} onClick={() => { setRoadObstruction(true); setAlertToast('Road obstruction report recorded') }}>Report road obstruction</button></div></div><div className="panel"><div className="panel-heading"><h2>Alert timeline</h2></div>{['Emergency request received', 'AI route validated', 'Police unit notified', ack ? 'Acknowledgement received' : 'Awaiting acknowledgement'].map((item, i) => <div className={`timeline-list-item ${i < (ack ? 4 : 3) ? 'done' : ''}`} key={item}><div>{i < (ack ? 4 : 3) ? <Check size={13} /> : i + 1}</div><strong>{item}</strong><span>{i === 3 ? 'Current' : `${i + 1} min ago`}</span></div>)}</div></div>
    </div>)
  if (kind === 'hospitals') return (
    <div className="module-page"><PageHeader eyebrow="HOSPITAL COORDINATION" title="Hospital Emergency" subtitle="Privacy-conscious simulated readiness and incoming ambulance information."
      action={<button className={`primary-btn ${teamReady ? 'acknowledged' : ''}`} onClick={() => setTeamReady(true)}><Hospital size={16} /> {teamReady ? 'Emergency Team Ready' : 'Prepare Emergency Team'}</button>} />
      {teamReady && <motion.div className="toast" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>Emergency team readiness confirmed</motion.div>}
      <div className="hospital-layout"><div className="incoming-card panel"><div className="panel-heading"><div><h2>Incoming Ambulance</h2><span>Government General Hospital</span></div><span className="status-pill green">En route</span></div><div className="incoming-main"><div className="incoming-ambulance"><Ambulance size={34} /></div><div><span>AMB-001 • TN 09 EM 1024</span><strong>Critical emergency</strong><p>Route status: Green corridor active</p></div><div className="incoming-eta"><strong>08</strong><span>minutes</span></div></div><div className="route-meta"><div><span>Notification</span><strong className="green-text">Delivered</strong></div><div><span>Current location</span><strong>Anna Salai</strong></div><div><span>Arrival queue</span><strong>Position 1</strong></div></div></div><div className="readiness-panel panel"><div className="panel-heading"><h2>Emergency Department Readiness</h2></div>{[['Department status', 'Ready'], ['Emergency team', teamReady ? 'Ready' : 'On standby'], ['Trauma bay', 'Available'], ['Case notification', 'Sent securely']].map(([label, value]) => <div className="readiness-row" key={label}><span>{label}</span><strong><i />{value}</strong></div>)}</div></div>
    </div>)
  return (
    <div className="module-page"><PageHeader eyebrow="V2X NETWORK" title="Connected Vehicle Alerts" subtitle="Demonstration notifications for nearby cars and bikes."
      action={<button className="primary-btn" onClick={() => useSimulationStore.getState().addEvent({ title: 'Connected vehicle alert broadcast', detail: '12 vehicles acknowledged the safe-driving notice', tone: 'blue' })}><Radio size={16} /> Broadcast Alert</button>} />
      <div className="vehicle-alert-layout"><div className="phone-dashboard"><div className="phone-top"><span>12:15</span><Wifi size={13} /></div><div className="alert-screen"><div className="alert-pulse"><Siren size={24} /></div><span>EMERGENCY VEHICLE APPROACHING</span><strong>Ambulance • 180 m behind</strong><p>Move safely to the left where possible and follow traffic rules.</p><button onClick={() => navigate('/corridors')}>View route</button></div></div><div className="vehicle-list panel"><div className="panel-heading"><div><h2>Nearby connected vehicles</h2><span>Approximate demonstration range</span></div></div>{[['CV-7742', '180 m', 'Delivered'], ['CV-2289', '245 m', 'Delivered'], ['CV-5510', '310 m', 'Acknowledged'], ['BIKE-8841', '390 m', 'Delivered']].map(([id, distance, status]) => <div className="vehicle-alert-row" key={id}><div className="vehicle-small-icon">{id.startsWith('BIKE') ? <Radio size={17} /> : <Building2 size={17} />}</div><div><strong>{id}</strong><span>{distance} • Approaching from behind</span></div><span className="status-pill green">{status}</span></div>)}</div></div>
    </div>)
}

function IntelligencePage() {
  const rerouted = useState(false)
  const [selectedRoute, setSelectedRoute] = useState('Primary: Anna Salai')
  return (
    <div className="module-page"><PageHeader eyebrow="DECISION SUPPORT" title="AI Traffic Intelligence" subtitle="Explainable, rule-based demonstration decisions. No real ML model is claimed."
      action={<button className="primary-btn" onClick={() => rerouted[1](!rerouted[0])}><BrainCircuit size={16} /> {rerouted[0] ? 'Route Restored' : 'Simulate Reroute'}</button>} />
      <div className="intelligence-grid"><div className="panel route-prediction"><div className="panel-heading"><h2>Route Prediction</h2><span>Anna Salai → Government General Hospital</span></div><div className="route-options">{[{ name: 'Primary: Anna Salai', time: '8 min', level: 'Moderate' }, { name: 'Alternate: Nandanam', time: '11 min', level: 'Low' }, { name: 'Alternate: Adyar Road', time: '14 min', level: 'High' }].map((route) => <button className={selectedRoute === route.name ? 'active' : ''} key={route.name} onClick={() => setSelectedRoute(route.name)}><div><strong>{route.name}</strong><span>{route.level} congestion</span></div><b>{route.time}</b></button>)}</div></div><div className="panel ai-explanation"><div className="panel-heading"><h2>AI Decision Explanation</h2><span>Rule-based simulation</span></div><div className="decision-flow">{[['Detected', 'AMB-001, Critical priority'], ['Considered', 'Distance, congestion, signal access'], ['Decision', rerouted[0] ? 'Alternate route selected' : `${selectedRoute} selected`], ['Reason', rerouted[0] ? 'Road obstruction detected ahead' : 'Route selected by current simulation priority'], ['Next action', 'Prepare CHN-101 through CHN-104']].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div></div>
      <div className="module-stats"><Stat label="Live ETA" value="08 min" icon={Activity} tone="cyan" /><Stat label="Congestion" value="Moderate" icon={TrafficCone} tone="amber" /><Stat label="Alternative routes" value={2} icon={ArrowDownToLine} tone="blue" /><Stat label="Priority" value="Critical" icon={Siren} tone="red" /></div>
    </div>
  )
}

function HealthPage() {
  const [ticket, setTicket] = useState('')
  const faults = [['CHN-103', 'Camera malfunction', 'Medium'], ['CHN-104', 'Heavy rain sensor', 'Low']]
  return (
    <div className="module-page"><PageHeader eyebrow="INFRASTRUCTURE HEALTH" title="Signal Health Monitoring" subtitle="Sensor, power, network and controller status for demonstration junctions."
      action={<button className="primary-btn" onClick={() => setTicket('MT-2026-041 created for CHN-103')}><Plus size={16} /> Create Maintenance Ticket</button>} />
      {ticket && <div className="toast"><Check size={15} /> {ticket}</div>}
      <div className="health-grid">{[['Junction cameras', '23/24'], ['Power supply', 'Healthy'], ['Backup power', 'Ready'], ['Network links', '22/24'], ['Controllers', 'Attention'], ['V2X gateways', 'Online']].map(([label, value], i) => <div className="health-card" key={label}><div className={`health-ring ${i === 4 ? 'amber' : ''}`}><Activity size={20} /></div><div><span>{label}</span><strong>{value}</strong></div></div>)}</div>
      <div className="details-grid"><div className="panel"><div className="panel-heading"><h2>Fault scenarios</h2></div>{faults.map(([id, fault, level]) => <div className="fault-row" key={id}><div><strong>{id}</strong><span>{fault}</span></div><span className={`priority-pill ${level === 'Medium' ? 'high' : 'standard'}`}>{level}</span></div>)}</div><div className="panel"><div className="panel-heading"><h2>Adaptive Timing</h2><span>CHN-102 • High density</span></div><div className="timing-compare"><div><span>Current timing</span><strong>55 sec</strong></div><ChevronRight size={18} /><div className="suggested"><span>Suggested timing</span><strong>68 sec</strong></div></div><p>Reason: elevated traffic volume and reduced sensor confidence suggest longer green duration.</p></div></div>
    </div>
  )
}

function SecurityPage() {
  const [mode, setMode] = useState('flow')
  const layers = ['Digital Certificate', 'Digital Signature', 'Rolling Auth Code', 'Challenge-Response', 'GPS Plausibility', 'Optional Camera', 'Tamper Detection']
  return (
    <div className="module-page"><PageHeader eyebrow="CYBERSECURITY CENTRE" title="Authentication & Trust" subtitle="Mock verification layers for demonstration only. No private keys or production certificates are used."
      action={<div className="filter-tabs"><button className={mode === 'flow' ? 'active' : ''} onClick={() => setMode('flow')}>Verification Flow</button><button className={mode === 'events' ? 'active' : ''} onClick={() => setMode('events')}>Security Events</button></div>} />
      <div className="module-stats"><Stat label="Authenticated" value={128} icon={ShieldCheck} tone="green" /><Stat label="Rejected" value={4} icon={Shield} tone="red" /><Stat label="Replay detections" value={2} icon={LockKeyhole} tone="amber" /><Stat label="HSM status" value="Ready" icon={LockKeyhole} tone="cyan" /></div>
      {mode === 'flow' ? <div className="security-flow panel"><div className="security-chain">{['Ambulance', 'Secure V2X', 'Signal Verification', 'Authentication', 'Priority Decision'].map((step, i) => <div className="security-node" key={step}><div>{i === 0 ? <Ambulance size={20} /> : i === 4 ? <ShieldCheck size={20} /> : <LockKeyhole size={20} />}</div><strong>{step}</strong>{i < 4 && <ChevronRight className="chain-arrow" size={18} />}</div>)}</div><div className="auth-layers">{layers.map((layer, i) => <motion.div key={layer} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}><span>{String(i + 1).padStart(2, '0')}</span><strong>{layer}</strong><div className="verified"><Check size={13} /> Verified</div></motion.div>)}</div></div> : <div className="panel event-table"><div className="panel-heading"><h2>Security event timeline</h2></div>{[['12:14:48', 'Certificate verified', 'AMB-001', 'Success'], ['12:14:50', 'GPS plausibility passed', 'AMB-001', 'Success'], ['12:09:22', 'Replay code rejected', 'UNKNOWN-17', 'Blocked']].map(([time, event, subject, result]) => <div className="security-event" key={time}><span>{time}</span><strong>{event}</strong><span>{subject}</span><b className={result === 'Blocked' ? 'red-text' : 'green-text'}>{result}</b></div>)}</div>}
    </div>
  )
}

function CommunicationPage() {
  const state = useSimulationStore()
  const online = state.communication === 'online'
  return (
    <div className="module-page"><PageHeader eyebrow="RESILIENT COMMUNICATION" title="Online / Offline Monitoring" subtitle="Observe cloud and direct V2X communication pathways."
      action={<div className="mode-toggle"><button className={online ? 'active' : ''} onClick={() => state.setCommunication('online')}><Wifi size={15} /> Online</button><button className={!online ? 'active' : ''} onClick={() => state.setCommunication('offline')}><CloudOff size={15} /> Offline V2X</button></div>} />
      <div className={`communication-flow panel ${online ? 'online' : 'offline'}`}><div className="communication-banner"><span className="status-dot" /><strong>{online ? 'Cloud-assisted mode active' : 'Direct V2X fallback active'}</strong><span>{online ? 'All services reachable' : 'Internet unavailable • Compatible infrastructure required'}</span></div><div className="flow-chain">{(online ? ['Ambulance', 'AI Cloud', 'Traffic Signals', 'Police', 'Hospital', 'Vehicles'] : ['Ambulance', 'Direct V2X', 'Traffic Signal', 'Next Signal', 'Police', 'Nearby Vehicles']).map((node, i) => <motion.div className="flow-node" key={node} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}><div>{i === 0 ? <Ambulance size={19} /> : i === 1 ? <Radio size={19} /> : i === 3 ? <TrafficCone size={19} /> : i === 4 ? <Shield size={19} /> : <Building2 size={19} />}</div><strong>{node}</strong>{i < 5 && <span className="flow-arrow"><ChevronRight size={16} /></span>}</motion.div>)}</div></div>
      <div className="module-stats"><Stat label="Communication" value={online ? 'Online' : 'Offline V2X'} icon={Radio} tone="green" /><Stat label="Packet delivery" value={online ? '99.8%' : '96.2%'} icon={Activity} tone="cyan" /><Stat label="Latency" value={online ? '42 ms' : '18 ms'} icon={CircleGauge} tone="amber" /><Stat label="Fallback status" value="Ready" icon={ShieldCheck} tone="green" /></div>
    </div>
  )
}

function AnalyticsPage() {
  const [range, setRange] = useState('Last 7 days')
  const requests = [{ d: 'Mon', v: 18 }, { d: 'Tue', v: 24 }, { d: 'Wed', v: 20 }, { d: 'Thu', v: 31 }, { d: 'Fri', v: 27 }, { d: 'Sat', v: 34 }, { d: 'Sun', v: 29 }]
  const cities = [{ name: 'Chennai', value: 42 }, { name: 'Coimbatore', value: 24 }, { name: 'Madurai', value: 18 }, { name: 'Tiruchirappalli', value: 16 }]
  const exportCsv = () => {
    const csv = 'metric,value,source\nEmergency requests,183,Simulated\nAverage response time,8.4 min,Simulated\nCoordinated intersections,4,Simulated\n'
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const link = document.createElement('a'); link.href = url; link.download = 'green-corridor-demo.csv'; link.click(); URL.revokeObjectURL(url)
  }
  const saveReport = () => {
    const report = { range, savedAt: new Date().toISOString(), source: 'Simulated demonstration data' }
    const existing = JSON.parse(localStorage.getItem('green-corridor-reports') || '[]') as unknown[]
    localStorage.setItem('green-corridor-reports', JSON.stringify([report, ...existing].slice(0, 10)))
  }
  return (
    <div className="module-page"><PageHeader eyebrow="SIMULATED REPORTING" title="Analytics & Reports" subtitle="Demonstration metrics only. No real connected-system data is claimed."
      action={<div className="header-actions"><div className="filter-tabs">{['Today', 'Last 7 days', 'Last 30 days', 'Custom'].map((item) => <button className={range === item ? 'active' : ''} key={item} onClick={() => setRange(item)}>{item}</button>)}</div><button className="secondary-btn" onClick={saveReport}>Save report</button><button className="secondary-btn" onClick={() => window.print()}>Print</button><button className="primary-btn" onClick={exportCsv}><Download size={16} /> Export CSV</button></div>} />
      <div className="analytics-grid"><div className="panel chart-card"><div className="panel-heading"><h2>Emergency requests by day</h2><span>Simulated</span></div><ResponsiveContainer width="100%" height={260}><AreaChart data={requests}><defs><linearGradient id="analyticsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4f7cff" stopOpacity={0.35}/><stop offset="95%" stopColor="#4f7cff" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#26394d" /><XAxis dataKey="d" stroke="#8290a3" /><YAxis stroke="#8290a3" /><Tooltip /><Area type="monotone" dataKey="v" stroke="#4f7cff" fill="url(#analyticsFill)" /></AreaChart></ResponsiveContainer></div><div className="panel chart-card"><div className="panel-heading"><h2>Requests by city</h2><span>Simulated</span></div><ResponsiveContainer width="100%" height={260}><BarChart data={cities} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="#26394d" /><XAxis type="number" stroke="#8290a3" /><YAxis type="category" dataKey="name" width={95} stroke="#8290a3" /><Tooltip /><Bar dataKey="value" fill="#19d5a3" radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer></div><div className="module-stats full"><Stat label="Avg. simulated response" value="8.4 min" icon={Activity} tone="cyan" /><Stat label="Coordinated intersections" value={4} icon={TrafficCone} tone="blue" /><Stat label="Signal uptime" value="99.2%" icon={Zap} tone="green" /><Stat label="Auth success" value="96.9%" icon={ShieldCheck} tone="green" /></div></div>
    </div>
  )
}

function ArchitecturePage() {
  const [selected, setSelected] = useState('AI / ML Layer')
  const descriptions: Record<string, string> = {
    'Emergency Vehicle Hardware': 'GPS, secure communication, HSM, 5G/V2X radio and backup battery. Rendered only as a conceptual architecture.',
    'Communication Layer': 'MQTT, WebSocket, HTTPS, C-V2X and DSRC pathways with online and direct-fallback options.',
    'Backend Services': 'API, vehicle events, signal coordination and notification services ready for FastAPI integration.',
    'AI / ML Layer': 'Rule-based route prediction in this demonstration, with future model-ready components for congestion, ETA and optimization.',
    'Data Layer': 'PostgreSQL-ready relational models and MongoDB-ready event storage concepts.',
    'Security': 'Certificate, signature, authentication, GPS validation and tamper-detection layers.',
    'User Applications': 'Ambulance, police, driver, hospital and traffic control interfaces.',
  }
  return (
    <div className="module-page"><PageHeader eyebrow="TECHNICAL ARCHITECTURE" title="Integrated System Design" subtitle="Backend-ready conceptual layers for the proposed demonstration platform."
      action={<span className="demo-pill small">No real backend connected</span>} />
      <div className="architecture-layout"><div className="architecture-layers">{Object.keys(descriptions).map((layer, i) => <motion.button key={layer} className={selected === layer ? 'active' : ''} onClick={() => setSelected(layer)} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}><span>{String(i + 1).padStart(2, '0')}</span><strong>{layer}</strong><ChevronRight size={16} /></motion.button>)}</div><div className="architecture-detail panel"><div className="architecture-icon"><Network size={28} /></div><span>Selected component</span><h2>{selected}</h2><p>{descriptions[selected]}</p><div className="architecture-tags">{selected.includes('Security') ? ['Certificates', 'HSM', 'Signatures'] : selected.includes('AI') ? ['Route prediction', 'Congestion', 'ETA'] : ['Future integration ready']}</div></div></div>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="module-page"><PageHeader eyebrow="THE INNOVATION" title="Secure AI-Based Smart Emergency Green Corridor System" subtitle="A professional demonstration of a proposed invention for Indian smart-city environments." />
      <div className="about-hero panel"><div><span className="eyebrow">PROJECT VISION</span><h2>Every second matters. Every signal makes a difference.</h2><p>The platform demonstrates how authorised emergency vehicles, AI route coordination, secure V2X communication and emergency-service teams could work together to reduce avoidable corridor delays.</p></div><div className="about-shield"><ShieldCheck size={56} /></div></div>
      <div className="about-grid">{[['Problem statement', 'Emergency vehicles face fragmented signals and limited advance coordination across congested Indian roads.'], ['Existing limitations', 'Independent signal control, limited police visibility, internet dependency and security gaps restrict reliable corridor operations.'], ['Proposed invention', 'A secure, AI-assisted coordination system combining GPS, V2X, signal preparation and stakeholder notification.'], ['Technical differentiation', 'Mock-authenticated multi-layer trust, online/offline design, route prediction and continuous signal restoration.']].map(([title, text]) => <div className="about-card" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      <div className="deployment-panel panel"><div className="panel-heading"><h2>Deployment Opportunities</h2></div><div className="deployment-tags">{['Fire engine priority', 'Police vehicle priority', 'Drone-assisted monitoring', 'Toll plaza integration', 'Railway crossing coordination', 'Emergency lane lighting', 'AI congestion prediction'].map((item) => <span key={item}><Check size={14} />{item}</span>)}</div></div>
      <div className="disclaimer-banner"><Shield size={18} /><p><strong>Important:</strong> This platform is a technology demonstration of a proposed invention, not an already deployed government traffic infrastructure system. Named institutions and locations are used only for fictional demonstration context.</p></div>
    </div>
  )
}

export default function OperationsPages({ page }: { page: PageType }) {
  if (page === 'vehicles') return <VehiclesPage />
  if (page === 'corridors') return <CorridorsPage />
  if (page === 'signals') return <SignalsPage />
  if (page === 'police' || page === 'hospitals' || page === 'connected') return <CoordinationPage kind={page} />
  if (page === 'intelligence') return <IntelligencePage />
  if (page === 'health') return <HealthPage />
  if (page === 'security') return <SecurityPage />
  if (page === 'communication') return <CommunicationPage />
  if (page === 'analytics') return <AnalyticsPage />
  if (page === 'architecture') return <ArchitecturePage />
  return <AboutPage />
}
