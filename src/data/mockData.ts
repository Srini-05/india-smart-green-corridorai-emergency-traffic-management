export const navSections = [
  {
    label: 'Operations',
    items: [
      { label: 'Overview', path: '/command', icon: 'layout' },
      { label: 'Emergency Vehicles', path: '/vehicles', icon: 'ambulance' },
      { label: 'Live Map', path: '/command', icon: 'map' },
      { label: 'Green Corridors', path: '/corridors', icon: 'route' },
      { label: 'Traffic Signals', path: '/signals', icon: 'traffic' },
    ],
  },
  {
    label: 'Coordination',
    items: [
      { label: 'Police', path: '/police', icon: 'shield' },
      { label: 'Hospitals', path: '/hospitals', icon: 'hospital' },
      { label: 'Connected Vehicles', path: '/connected', icon: 'car' },
      { label: 'AI Intelligence', path: '/intelligence', icon: 'brain' },
    ],
  },
  {
    label: 'Infrastructure',
    items: [
      { label: 'Signal Health', path: '/health', icon: 'activity' },
      { label: 'Security', path: '/security', icon: 'lock' },
      { label: 'Communication', path: '/communication', icon: 'radio' },
      { label: 'Analytics', path: '/analytics', icon: 'chart' },
      { label: 'Architecture', path: '/architecture', icon: 'network' },
      { label: 'About', path: '/about', icon: 'info' },
    ],
  },
]

export const signals = [
  { id: 'CHN-101', name: 'Anna Salai / Cathedral Road', phase: 'Green', time: 24, density: 'Moderate', health: 'Healthy', lat: 13.058, lng: 80.259 },
  { id: 'CHN-102', name: 'T. Nagar / Mount Road', phase: 'Red', time: 38, density: 'High', health: 'Healthy', lat: 13.041, lng: 80.235 },
  { id: 'CHN-103', name: 'Adyar Junction', phase: 'Green', time: 31, density: 'Low', health: 'Attention', lat: 13.006, lng: 80.256 },
  { id: 'CHN-104', name: 'Guindy Flyover', phase: 'Yellow', time: 8, density: 'Moderate', health: 'Healthy', lat: 13.010, lng: 80.220 },
]

export const vehicles = [
  { id: 'AMB-001', reg: 'TN 09 EM 1024', status: 'In transit', location: 'Anna Salai, Chennai', coords: '13.0581, 80.2590', speed: 44, direction: 'South-east', hospital: 'Government General Hospital', priority: 'Critical', eta: '08 min', comm: 'Online', auth: 'Verified' },
  { id: 'AMB-002', reg: 'TN 02 EM 2281', status: 'Active', location: 'Guindy, Chennai', coords: '13.0100, 80.2200', speed: 38, direction: 'North-east', hospital: 'Rajiv Gandhi GGH', priority: 'High', eta: '12 min', comm: 'Online', auth: 'Verified' },
  { id: 'AMB-003', reg: 'TN 10 EM 3378', status: 'Offline', location: 'Velachery, Chennai', coords: '12.9815, 80.2181', speed: 0, direction: 'Stopped', hospital: 'Omandurar HMI', priority: 'Standard', eta: '—', comm: 'Offline', auth: 'Pending' },
]
