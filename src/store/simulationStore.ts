import { create } from 'zustand'

export type SimulationStatus = 'idle' | 'running' | 'paused' | 'completed'
export type DemoRole = 'Traffic Administrator' | 'Police Coordinator' | 'Hospital Coordinator' | 'Vehicle Operator'
export type DemoCity = 'Chennai' | 'Coimbatore' | 'Madurai' | 'Tiruchirappalli'

export interface EventItem {
  id: number
  title: string
  detail: string
  time: string
  tone: 'green' | 'blue' | 'red' | 'amber'
}

interface SimulationState {
  status: SimulationStatus
  progress: number
  speed: number
  eta: number
  communication: 'online' | 'offline'
  priority: 'Critical' | 'High' | 'Standard'
  activeCorridor: boolean
  events: EventItem[]
  start: () => void
  pause: () => void
  resume: () => void
  stop: () => void
  restart: () => void
  reset: () => void
  tick: () => void
  setCommunication: (mode: 'online' | 'offline') => void
  setPriority: (priority: 'Critical' | 'High' | 'Standard') => void
  addEvent: (event: Omit<EventItem, 'id' | 'time'>) => void
  city: DemoCity
  role: DemoRole
  language: 'English' | 'Tamil'
  selectedVehicles: string[]
  savedRoutes: string[]
  setCity: (city: DemoCity) => void
  setRole: (role: DemoRole) => void
  setLanguage: (language: 'English' | 'Tamil') => void
  toggleVehicle: (vehicleId: string) => void
  saveRoute: (route: string) => void
}

const initialEvents: EventItem[] = [
  { id: 1, title: 'Ambulance detected', detail: 'AMB-001 • Anna Salai', time: '12:14:42 IST', tone: 'blue' },
  { id: 2, title: 'Request authenticated', detail: 'Digital certificate and GPS verified', time: '12:14:48 IST', tone: 'green' },
  { id: 3, title: 'Route predicted', detail: '4 intersections • 3.8 km', time: '12:14:53 IST', tone: 'blue' },
  { id: 4, title: 'Police notified', detail: 'Adyar zone response team alerted', time: '12:15:01 IST', tone: 'amber' },
]

export const useSimulationStore = create<SimulationState>((set, get) => ({
  status: 'idle',
  progress: 18,
  speed: 44,
  eta: 8,
  communication: 'online',
  priority: 'Critical',
  activeCorridor: false,
  events: initialEvents,
  start: () => set({
    status: 'running',
    progress: 18,
    activeCorridor: true,
    eta: 8,
    speed: 44,
    events: [
    { id: Date.now(), title: 'Green corridor activated', detail: 'Ambulance AMB-001 authorised', time: 'Just now', tone: 'green' as const },
      ...get().events,
    ].slice(0, 8),
  }),
  pause: () => set({ status: 'paused' }),
  resume: () => set({ status: 'running', activeCorridor: true }),
  stop: () => set({ status: 'idle', activeCorridor: false, speed: 0 }),
  restart: () => set({ status: 'running', progress: 18, speed: 44, eta: 8, activeCorridor: true }),
  reset: () => set({ status: 'idle', progress: 18, speed: 44, eta: 8, communication: 'online', priority: 'Critical', activeCorridor: false, events: initialEvents }),
  tick: () => {
    const state = get()
    if (state.status !== 'running') return
    const progress = Math.min(100, state.progress + 1.25)
    if (progress >= 100) {
      set({
        status: 'completed',
        progress: 100,
        activeCorridor: false,
        eta: 0,
        speed: 0,
        events: [
          { id: Date.now(), title: 'Ambulance arrived', detail: 'Government General Hospital • Hand-off complete', time: 'Just now', tone: 'green' as const },
          ...state.events,
        ].slice(0, 8),
      })
      return
    }
    set({
      progress,
      speed: 40 + Math.round(Math.random() * 10),
      eta: Math.max(1, Math.ceil((100 - progress) / 12)),
    })
  },
  setCommunication: (communication) => set({ communication }),
  setPriority: (priority) => set({ priority }),
  addEvent: (event) => set((state) => ({
    events: [{ id: Date.now(), time: 'Just now', ...event }, ...state.events].slice(0, 10),
  })),
  city: 'Chennai',
  role: 'Traffic Administrator',
  language: 'English',
  selectedVehicles: ['AMB-001'],
  savedRoutes: (() => {
    try {
      return JSON.parse(localStorage.getItem('green-corridor-routes') || '[]') as string[]
    } catch {
      return []
    }
  })(),
  setCity: (city) => set({ city, progress: 18, activeCorridor: false, status: 'idle' }),
  setRole: (role) => set({ role }),
  setLanguage: (language) => set({ language }),
  toggleVehicle: (vehicleId) => set((state) => ({
    selectedVehicles: state.selectedVehicles.includes(vehicleId)
      ? state.selectedVehicles.filter((id) => id !== vehicleId)
      : [...state.selectedVehicles, vehicleId],
  })),
  saveRoute: (route) => set((state) => {
    const savedRoutes = [route, ...state.savedRoutes.filter((item) => item !== route)].slice(0, 8)
    localStorage.setItem('green-corridor-routes', JSON.stringify(savedRoutes))
    return { savedRoutes }
  }),
}))
