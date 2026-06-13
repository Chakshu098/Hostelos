# 🏢 HostelOS AI — Enterprise Residential Operations OS

> **A premium, high-density mission control command center engineered for leading educational institutions, Ivy League universities, IITs, and large-scale residential complexes.**

---

## 🚀 Platform Architecture & Concept

HostelOS AI bridges the gap between old-fashioned administrative portals and modern operations intelligence. Drawing design inspiration from systems like **Stripe**, **ServiceNow**, **Workday**, and **Microsoft Power BI**, the platform consolidates student data, dining logistics, security checks, and financial records into a unified command shell.

```
                  ┌──────────────────────────────────────────┐
                  │          HostelOS AI Core Shell          │
                  └────────────────────┬─────────────────────┘
                                       │
            ┌──────────────────────────┼──────────────────────────┐
            ▼                          ▼                          ▼
 ┌─────────────────────┐    ┌─────────────────────┐    ┌─────────────────────┐
 │    Admin Portal     │    │    Warden Portal    │    │   Student Portal    │
 ├─────────────────────┤    ├─────────────────────┤    ├─────────────────────┤
 │ • Command Center    │    │ • Approvals Queue   │    │ • Leaves Requests   │
 │ • Predictive Insights│   │ • Curfew Monitors   │    │ • Ledger Settlements│
 │ • Digital Twins Map │    │ • Directory Logs    │    │ • Helpdesk Tickets  │
 └─────────────────────┘    └─────────────────────┘    └─────────────────────┘
```

---

## 🛠️ Key Stakeholder Modules

### 1. Operations Command Center
- **Dynamic Digital Twin Map**: Monitor real-time block, floor, and bed allocations with occupied/available state indicators.
- **SLA Telemetry**: Custom SVG trend lines projecting occupancy rates, grid loads, and active incidents.
- **Live stream**: Event logs mapping curfews, registrations, and logins in real-time.

### 2. AI Predictive Operations
- **Risk Index scoring (92% Confidence)**: Automated warning triggers for curate curfew delays and utility spikes.
- **Diagnostics Valve Heatmap**: Flag predictive pipeline/facilities failures.

### 3. Student Digital Identity & Portal Console
- **Barcode Verification**: Rotating QR access tokens to block entry pass screenshots.
- **Outstanding Ledger**: Direct student dues tracking with settlement actions.
- **Helpdesk Ticket Builder**: IT & plumbing repair forms with AI-driven priority classifications.

### 4. Visitor Security Desk
- **Guest OCR Scanner**: Integrated government ID scanner simulator checking host residents dynamically.
- **Curfew Exit Trackers**: Warns desk personnel of overdue checkouts.

### 5. Emergency SOS Dispatcher
- **Muster Alarm Queue**: Evacuation beacons and medical emergency logs.
- **Patrol routing**: Dispatch patrol guards and track response timeline history.

---

## 💻 Tech Stack

- **Framework**: React 19 + TypeScript (strict compilation checks enabled)
- **Tooling**: Vite (Hot Module Replacement)
- **Iconography**: Lucide React
- **Design System**: Strict Custom CSS Variable tokens (`#0B0F19` background & `#131C2E` card surfaces) for a premium dark navy layout.

---

## ⚙️ Installation & Running Locally

### Prerequisites
- Node.js (v18+)
- npm

### 1. Install dependencies
```bash
npm install
```

### 2. Launch Vite development server
```bash
npm run dev
```
*Dev server will run at `http://localhost:5173/`.*

### 3. Compile production bundle
```bash
npm run build
```
*Outputs static bundle under `dist/` directory.*
