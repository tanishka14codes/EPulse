<div align="center">

# ⚡ EPulse — Cloud Latency & Synthetic Telemetry Dashboard

**A real-time cloud observability and multi-region latency monitoring platform built with React, Vite, Tailwind CSS, and Supabase.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-00C896?style=for-the-badge&logo=github)](https://tanishka14codes.github.io/EPulse/)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%2B_Realtime-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

[View Live Dashboard](https://tanishka14codes.github.io/EPulse/) · [Report a Bug](https://github.com/tanishka14codes/EPulse/issues) · [Request Feature](https://github.com/tanishka14codes/EPulse/issues)

</div>

---

## 📖 Overview

**EPulse** is a lightweight, browser-based cloud observability platform designed to measure, visualize, and log endpoint performance across distributed global edge regions. Inspired by enterprise tools like Datadog, Pingdom, and Cloudflare Radar, EPulse lets developers run on-demand synthetic health checks against public endpoints, inspect step-by-step latency waterfalls, and stream telemetry updates live into a cloud PostgreSQL database via WebSockets—without refreshing the page.

---

## ✨ Key Features

- **On-Demand Synthetic Probe Runner:** Test public HTTP/HTTPS endpoints (such as `https://api.github.com` or `https://www.google.com`) and generate full waterfall timing breakdowns covering **DNS Lookup**, **TCP Handshake**, **TLS Negotiation**, **Time-to-First-Byte (TTFB)**, and **Download** latency.
- **8-Region Global Edge Matrix:** Compare simulated round-trip time (RTT) and regional availability across 8 global Points of Presence (PoPs).
- **Real-Time Telemetry Streaming:** Powered by **Supabase Realtime (`postgres_changes`)** WebSockets—every dispatched probe is persisted to PostgreSQL and pushed instantaneously to the live latency curve, regional matrix, and terminal log feed.
- **Interactive Terminal Log Stream:** Displays live structured network events and HTTP status codes (`200 OK`, latency metrics, and region codes) in a clean console-style stream.
- **Zero-Cost, Serverless Architecture:** Hosted entirely on GitHub Pages with a Supabase PostgreSQL backend and Row-Level Security (RLS) policies for safe public telemetry reads/writes.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A[User / Browser] -->|Opens Dashboard| B[GitHub Pages\nReact + Vite + Tailwind]
    B -->|1. Dispatch Synthetic Probe| C[ProbeModal.jsx\nMulti-Region Runner]
    C -->|2. Batch Insert Telemetry| D[(Supabase PostgreSQL\nprobe_logs & monitored_endpoints)]
    D -->|3. RLS Policy Validation| E[Public Read/Insert\nSecurity Policies]
    D -->|4. WebSocket postgres_changes| F[Supabase Realtime Channel]
    F -->|5. Live Stream Update| G[App.jsx State]
    G --> H[Live Latency Chart]
    G --> I[8-Region Edge Matrix]
    G --> J[Terminal Log Stream]
```

### Data Flow
1. **Trigger:** A user selects a preset or enters a public URL in the **Probe URL** modal and clicks **Dispatch Synthetic Probe**.
2. **Execution & Persistence:** `ProbeModal.jsx` generates the multi-region timing breakdown (`endpoint_url`, `region`, `status_code`, `latency_ms`, `dns_time_ms`, `tls_time_ms`, `ttfb_ms`) and batch-inserts the rows into the Supabase `probe_logs` table.
3. **Realtime Broadcast:** Supabase emits a `postgres_changes` event over an active WebSocket channel.
4. **UI Sync:** `App.jsx` listens for incoming inserts and dynamically updates the **Live Latency Chart**, **Edge Matrix** regional badges, and **Terminal Log Stream** with zero page reloads.

---

## 🌍 Monitored Edge Regions (PoPs)

| Region Code | Location | Zone |
| :--- | :--- | :--- |
| **`FRA-1`** | Frankfurt, Germany | EU-Central |
| **`LHR-1`** | London, United Kingdom | EU-West |
| **`IAD-1`** | New York / Ashburn, United States | US-East |
| **`BOM-1`** | Mumbai, India | AP-South |
| **`NRT-1`** | Tokyo, Japan | AP-Northeast |
| **`SIN-1`** | Singapore | AP-Southeast |
| **`SYD-1`** | Sydney, Australia | OC-East |
| **`GRU-1`** | São Paulo, Brazil | SA-East |

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS |
| **Database** | Supabase (PostgreSQL) |
| **Realtime Layer** | Supabase Realtime (WebSockets / `postgres_changes`) |
| **Security** | PostgreSQL Row-Level Security (RLS) policies + `.env` protection |
| **Deployment** | GitHub Pages (`gh-pages`) |

---

## 📂 Project Structure

```text
edgepulse_cloud_monitor/
├── src/
│   ├── components/
│   │   ├── ProbeModal.jsx       # On-demand synthetic probe runner & Supabase batch inserts
│   │   ├── EndpointsTable.jsx   # Monitored endpoints overview & metrics table
│   │   └── ...                  # Charts, Edge Matrix & Terminal Log components
│   ├── lib/
│   │   └── supabaseClient.js    # Configured @supabase/supabase-js client
│   └── App.jsx                  # Main layout & Supabase Realtime WebSocket subscription
├── .env                         # Local environment variables (gitignored)
├── .gitignore                   # Protects .env and build artifacts
├── vite.config.js               # Configured with base: '/EPulse/' for GitHub Pages
└── package.json                 # Includes predeploy & deploy scripts
```

---

## 🚀 Run Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/tanishka14codes/EPulse.git](https://github.com/tanishka14codes/EPulse.git)
   cd EPulse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_public_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (e.g., `http://localhost:5173/EPulse/`).

---

## 🗄️ Supabase Setup

Make sure your Supabase project has `probe_logs` added to the `supabase_realtime` publication and apply Row-Level Security policies for public telemetry access:

```sql
create policy "Allow public read on probe_logs"
on public.probe_logs for select using (true);

create policy "Allow public insert on probe_logs"
on public.probe_logs for insert with check (true);

create policy "Allow public read on monitored_endpoints"
on public.monitored_endpoints for select using (true);

create policy "Allow public insert on monitored_endpoints"
on public.monitored_endpoints for insert with check (true);
```

---

## 📦 Deployment (GitHub Pages)

To rebuild and publish updates to GitHub Pages:

```bash
npm run deploy
```

This runs `predeploy` (`npm run build`) and pushes the production `dist/` bundle to the `gh-pages` branch.

---

## 🛡️ Safety & Scope

EPulse performs standard read-only synthetic health checks and latency visualizations against publicly accessible endpoints. It does not perform port scanning, credential testing, load/stress attacks, or access any private data.

---

## 👩💻 Author

**Tanishka Shinde**  
B.Tech Computer Science Engineering (Cloud Computing) · MIT ADT University, Pune  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/tanishka-shinde-769a24321)
[![GitHub](https://img.shields.io/badge/GitHub-tanishka14codes-181717?style=flat-square&logo=github)](https://github.com/tanishka14codes)
