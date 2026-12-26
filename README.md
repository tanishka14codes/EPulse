<div align="center">

# ⚡ EPulse — Cloud Latency & Synthetic Telemetry Platform

**A multi-user, real-time cloud observability and endpoint latency monitoring SaaS built with React, Vite, Tailwind CSS, and Supabase.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-00C896?style=for-the-badge&logo=github)](https://tanishka14codes.github.io/EPulse/)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%2B_PostgreSQL_%2B_RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

[View Live Dashboard](https://tanishka14codes.github.io/EPulse/) · [Report a Bug](https://github.com/tanishka14codes/EPulse/issues) · [Request Feature](https://github.com/tanishka14codes/EPulse/issues)

</div>

---

## 📖 Overview

**EPulse** is a clean, uncluttered cloud observability web application designed to help developers and students measure, visualize, and track website performance across distributed global edge regions.

Each user gets their own private workspace powered by **Supabase Auth** and PostgreSQL **Row-Level Security (RLS)**—so you can sign in, dispatch synthetic probes against public endpoints, inspect step-by-step latency waterfalls, and review your personal probe history anytime without seeing anyone else's data.

---

## ✨ Key Features & App Flow

EPulse is organized into **4 focused views** for a calm, distraction-free experience:

1. **🔐 Auth Gate (`Login / Sign Up`):** Secure email & password authentication powered by Supabase Auth. Unauthenticated visitors only see a clean, centered sign-in card.
2. **🏠 Home (Overview Dashboard):** A calm landing view displaying 4 personal KPI cards (*Total Probes Run*, *Average Latency*, *Fastest Region*, *Last Probed URL*), a **Run New Probe** shortcut, and a **Live Latency Chart**.
3. **🎯 Probe (Dedicated Runner):** A spacious full-page synthetic probe runner where you enter a public URL (or choose a preset), dispatch a check across 8 global regions, and inspect the complete latency waterfall breakdown.
4. **🕒 History (Personal Probe Logs):** A searchable log showing **only your own** past probe runs—including URL, timestamp, average RTT, fastest region, and status code. Clicking any row opens a detail panel with the full 8-region breakdown.

---

## 📚 Telemetry Glossary (For Beginners)

New to cloud networking and observability? Here is what EPulse measures during every check:

* **Synthetic Probing:** Automatically sending a simulated, read-only request to a website or API from multiple global regions to check if it is online and how fast it responds—before real users notice a slowdown.
* **DNS (Domain Name System Lookup):** The time it takes to translate a human-readable domain name (like `api.github.com`) into its machine-readable IP address—like looking up a contact in a phone book.
* **TCP (Transmission Control Protocol Handshake):** The time needed to establish a reliable connection between the probe client and the destination server (the standard "3-way handshake": `SYN`, `SYN-ACK`, `ACK`).
* **TLS (Transport Layer Security Negotiation):** The time spent setting up an encrypted HTTPS connection so data travels securely between client and server (exchanging certificates and agreeing on encryption keys).
* **TTFB (Time to First Byte):** How long the client waits after sending the request until the **very first byte** of the server's response arrives. This reflects server processing speed and backend responsiveness.
* **Total RTT (Round-Trip Time):** The complete end-to-end time (in milliseconds, `ms`) from sending the request to receiving the response—combining DNS, TCP, TLS, TTFB, and download time. Lower RTT means a faster website.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A[User / Browser] -->|Opens App| B[GitHub Pages\nReact + Vite + Tailwind]
    B -->|1. Sign In / Sign Up| C[Supabase Auth\nSession & JWT]
    C -->|2. Authenticated Requests| D[(Supabase PostgreSQL\nprobe_logs with user_id)]
    D -->|3. Row-Level Security| E[Private RLS Policies\nauth.uid = user_id]
    B -->|4. Dispatch Probe| F[ProbePage.jsx\n8-Region Runner]
    F -->|5. Save Batch Results| D
    D -->|6. Load Personal Logs| G[Home KPIs & History Table]
```

---

## 🌍 Simulated Edge Regions (PoPs)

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
| **Authentication** | Supabase Auth (Email & Password) |
| **Database** | Supabase (PostgreSQL) |
| **Security & Privacy** | PostgreSQL Row-Level Security (RLS) scoped per `user_id` + `.env` protection |
| **Deployment** | GitHub Pages (`gh-pages`) |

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

## 🗄️ Supabase Setup (Per-User Private History)

Enable **Email** under **Authentication → Sign In / Providers**, then run this SQL in the Supabase **SQL Editor**:

```sql
alter table public.probe_logs
add column if not exists user_id uuid references auth.users(id) on delete cascade default auth.uid();

alter table public.probe_logs enable row level security;

create policy "Users can read their own probe_logs"
on public.probe_logs for select
using (auth.uid() = user_id);

create policy "Users can insert their own probe_logs"
on public.probe_logs for insert
with check (auth.uid() = user_id);
```

---

## 📦 Deployment (GitHub Pages)

To rebuild and publish updates live to GitHub Pages:

```bash
npm run deploy
```

---

## 🛡️ Safety & Scope

EPulse performs standard read-only synthetic health checks and latency visualizations against publicly accessible endpoints. It does not perform port scanning, credential testing, stress/load attacks, or expose any user's data to other accounts.

---

## 👩‍💻 Author

**Tanishka Shinde**  
B.Tech Computer Science Engineering (Cloud Computing) · MIT ADT University, Pune  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/tanishka-shinde-769a24321)
[![GitHub](https://img.shields.io/badge/GitHub-tanishka14codes-181717?style=flat-square&logo=github)](https://github.com/tanishka14codes)
