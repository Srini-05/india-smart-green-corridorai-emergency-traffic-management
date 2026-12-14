import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { motion } from 'framer-motion'
import {
  Ambulance, Activity, Radio, ShieldCheck, Siren, TrafficCone, Pause, Play,
  RotateCcw, Square, Clock3, BellRing, ChevronRight,
} from 'lucide-react'
import { useSimulationStore } from '../store/simulationStore'
import { signals } from '../data/mockData'

const icon = (text: string, type: string) => L.divIcon({
  className: 'custom-map-icon',
  html: `<div class="map-marker ${type}">${text}</div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
})

export default function CommandCentre() {
  const state = useSimulationStore()
  const [selectedVehicle, setSelectedVehicle] = useState('AMB-001')
  const cityCenters: Record<string, [number, number]> = {
    Chennai: [13.035, 80.238],
    Coimbatore: [11.0168, 76.9558],
    Madurai: [9.9252, 78.1198],
    Tiruchirappalli: [10.7905, 78.7047],
  }
  const mapCenter = cityCenters[state.city] || cityCenters.Chennai
  const offsetLat = mapCenter[0] - 13.035
  const offsetLng = mapCenter[1] - 80.238
  const lat = 13.058 - state.progress * 0.0005 + offsetLat
  const lng = 80.259 - state.progress * 0.00038 + offsetLng
  const route = useMemo(() => [
    [13.058 + offsetLat, 80.259 + offsetLng],
    [13.045 + offsetLat, 80.245 + offsetLng],
    [13.030 + offsetLat, 80.230 + offsetLng],
    [13.010 + offsetLat, 80.220 + offsetLng],
  ] as [number, number][], [offsetLat, offsetLng])

  const metrics = [
    { label: 'Active Emergency Vehicles', value: state.status === 'idle' ? 3 : 3, suffix: '', icon: Ambulance, tone: 'red' },
    { label: 'Active Green Corridors', value: state.activeCorridor ? 1 : 0, suffix: '', icon: RouteIcon, tone: 'green' },
    { label: 'Coordinated Intersections', value: 4, suffix: '', icon: TrafficCone, tone: 'blue' },
    { label: 'Signals Online', value: 24, suffix: '/24', icon: Activity, tone: 'cyan' },
    { label: 'Pending Alerts', value: 4, suffix: '', icon: BellRing, tone: 'amber' },
    { label: 'Communication Status', value: state.communication === 'online' ? 100 : 72, suffix: '%', icon: Radio, tone: 'green' },
  ]

  return (
    <div className="command-centre">
      <div className="page-heading">
        <div><span className="eyebrow">CHENNAI • LIVE OPERATIONS</span><h1>Traffic Command Centre</h1></div>
        <div className="simulation-controls">
          {state.status === 'running'
            ? <button className="control-btn" onClick={state.pause}><Pause size={15} /> Pause</button>
            : <button className="control-btn primary" onClick={state.status === 'paused' ? state.resume : state.start}><Play size={15} /> {state.status === 'paused' ? 'Resume' : 'Start'}</button>}
          <button className="control-btn" onClick={state.restart}><RotateCcw size={15} /> Restart</button>
          <button className="control-btn" onClick={state.stop}><Square size={14} /> Stop</button>
        </div>
      </div>

      <div className="metric-grid">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div className={`metric-card ${metric.tone}`} key={metric.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
              <div className="metric-icon"><Icon size={19} /></div>
              <div><span>{metric.label}</span><strong>{metric.value}<small>{metric.suffix}</small></strong></div>
              <div className="metric-status"><i /> Live</div>
            </motion.div>
          )
        })}
      </div>

      <div className="command-grid">
        <section className="map-panel panel">
          <div className="panel-heading"><div><span className="live-badge"><i /> LIVE MAP</span><h2>Chennai Green Corridor Network</h2></div><div className="map-status">Simulated road network</div></div>
          <div className="map-wrap">
            <MapContainer center={mapCenter} zoom={12} scrollWheelZoom className="leaflet-map">
              <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Polyline positions={route} pathOptions={{ color: state.activeCorridor ? '#18d5a3' : '#4f7cff', weight: state.activeCorridor ? 7 : 4, opacity: 0.85, dashArray: state.activeCorridor ? '12 8' : undefined }} />
              <Marker position={[lat, lng]} icon={icon('A', 'ambulance')}><Popup><strong>AMB-001</strong><br />Critical emergency • {state.speed} km/h</Popup></Marker>
              {signals.map((signal) => (
                <Marker key={signal.id} position={[signal.lat + offsetLat, signal.lng + offsetLng]} icon={icon(signal.phase === 'Green' ? 'G' : 'S', signal.phase === 'Green' ? 'signal-green' : 'signal')}>
                  <Popup><strong>{signal.id}</strong><br />{signal.name}<br />Phase: {signal.phase}</Popup>
                </Marker>
              ))}
              <Marker position={[13.006 + offsetLat, 80.256 + offsetLng]} icon={icon('H', 'hospital')}><Popup><strong>Government General Hospital</strong><br />Demonstration destination</Popup></Marker>
              <Marker position={[13.010 + offsetLat, 80.220 + offsetLng]} icon={icon('P', 'police')}><Popup><strong>City Police Coordination Point</strong><br />Mock response unit</Popup></Marker>
              <Circle center={[13.041 + offsetLat, 80.235 + offsetLng]} radius={850} pathOptions={{ color: '#f59e0b', fillColor: '#f59e0b', fillOpacity: 0.12 }} />
            </MapContainer>
            <div className="map-legend"><span><i className="green" />Green corridor</span><span><i className="red" />Ambulance</span><span><i className="amber" />Congestion</span></div>
          </div>
        </section>

        <aside className="operations-panel panel">
          <div className="panel-heading"><div><h2>Live Operations</h2><span>Unified event stream</span></div><button className="icon-btn" onClick={() => document.querySelector('.timeline-panel')?.scrollIntoView({ behavior: 'smooth' })} aria-label="View emergency timeline"><ChevronRight size={16} /></button></div>
          <div className="vehicle-selector">
            {['AMB-001', 'AMB-002', 'AMB-003'].map((vehicle) => (
              <button key={vehicle} className={selectedVehicle === vehicle ? 'active' : ''} onClick={() => setSelectedVehicle(vehicle)}>{vehicle}</button>
            ))}
          </div>
          <div className="event-feed">
            {state.events.map((event) => (
              <motion.div className="feed-item" key={event.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}>
                <div className={`feed-marker ${event.tone}`} /><div><strong>{event.title}</strong><p>{event.detail}</p><span>{event.time}</span></div>
              </motion.div>
            ))}
          </div>
        </aside>
      </div>

      <section className="timeline-panel panel">
        <div className="panel-heading"><div><h2>Emergency Journey Timeline</h2><span>AMB-001 • Government General Hospital</span></div><div className="eta-chip"><Clock3 size={15} /> ETA {state.eta} min</div></div>
        <div className="journey-progress"><div style={{ width: `${state.progress}%` }} /></div>
        <div className="timeline">
          {['Ambulance detected', 'Authenticated', 'Route predicted', 'Signals prepare', 'Corridor activated', 'Vehicle approaching', 'Vehicle passed', 'Signals restored'].map((step, index) => (
            <div className={`timeline-step ${state.progress >= index * 12.5 ? 'complete' : ''}`} key={step}>
              <div className="timeline-node">{index < 4 ? index + 1 : index === 4 ? <Siren size={13} /> : <ShieldCheck size={13} />}</div><strong>{step}</strong><span>{index < 4 ? 'Complete' : 'Pending'}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function RouteIcon(props: { size?: number }) {
  return <Siren size={props.size} />
}
