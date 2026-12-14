# Frontend Architecture

## Layers

1. **Presentation** – Landing page, responsive command centre, and operational route pages.
2. **Shared state** – Zustand simulation store for status, progress, ETA, communication mode and events.
3. **Data** – Fictional Chennai vehicles, signals and locations.
4. **Visualization** – Leaflet map, Recharts, Framer Motion and CSS/SVG animations.
5. **Integration-ready service boundary** – REST API, WebSocket and optional MQTT environment values.

## Future backend integration

- Replace mock arrays with typed API service calls.
- Publish simulation transitions through WebSocket events.
- Add FastAPI authentication and RBAC middleware.
- Add PostgreSQL models for vehicles, corridors, intersections, alerts and events.
- Add MQTT bridge topics for deployed compatible signal and vehicle infrastructure.
- Keep real-world commands behind server-side authorization and safety interlocks.

## Suggested FastAPI service modules

- `app/api/vehicles.py` – vehicle registration and simulation events
- `app/api/corridors.py` – route and intersection coordination
- `app/api/signals.py` – read-only status and authorized command preparation
- `app/api/security.py` – certificate and signature verification
- `app/ws/events.py` – live event fan-out
- `app/services/mqtt_gateway.py` – compatible field-device broker adapter

## Suggested PostgreSQL models

- `vehicles`, `ambulance_dispatches`
- `routes`, `intersections`, `signal_states`
- `security_events`, `corridor_events`
- `police_acknowledgements`, `hospital_notifications`
- `maintenance_tickets`, `report_exports`

Production cryptography and live signal control must be deployed only with audited custody, HSM-backed signing, role-based authorization, traffic-authority approval and fail-safe signal interlocks.
