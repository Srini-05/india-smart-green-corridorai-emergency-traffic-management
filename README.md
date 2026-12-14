# India Smart Green Corridor – AI Traffic Management Platform

A premium, local demonstration of a secure AI-assisted emergency green corridor platform for Indian cities. It uses fictional Chennai locations and clearly identifies all operational values as simulated.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Demonstration instructions

1. Open the public landing page.
2. Launch the Command Centre.
3. Use **Start** to begin the shared ambulance simulation.
4. Use **Pause**, **Resume**, **Restart**, or **Stop** to control the demonstration.
5. Explore Green Corridors, Traffic Signals, Police, Hospitals, Connected Vehicles, AI Intelligence, Security, Health, Communication, Analytics, Architecture, and About pages.

The website does not control real traffic signals or claim to be an operational government system.

## Environment variables

Copy `.env.example` to `.env.local` for future integrations.

```dotenv
VITE_API_BASE_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000/ws
VITE_MQTT_URL=
VITE_MAP_TILE_URL=https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
```

No API keys or secrets are required for the local simulation. Do not place private keys or credentials in frontend environment variables.

## Architecture

- React 19 and Vite
- TypeScript
- React Router
- Zustand shared simulation store
- Framer Motion
- Recharts
- React Leaflet and OpenStreetMap
- Lucide React

The frontend is structured for future FastAPI, WebSocket, PostgreSQL, MQTT and C-V2X integration. A future backend may replace mock data and the central simulation store without changing the route structure.
