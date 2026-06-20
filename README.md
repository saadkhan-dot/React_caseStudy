👁️ ProctorGaze Panel

Smart Online Exam Monitoring & Proctoring Control Console

ProctorGaze is a real-time monitoring dashboard built for invigilators and exam administrators to oversee online examinations. It simulates a live AI-proctoring environment — tracking student gaze, tab activity, blocked applications, network stability, and risk scoring — all from a single control panel.


⚠️ Note: This is a frontend simulation/prototype. Student behavior, alerts, and network metrics are generated client-side via a randomized event engine (no backend, no real camera/AI processing is connected by default).




🔗 Links


Live Demo: [ ADD_LIVE_DEMO_URL_HERE ]


📋 Table of Contents


Tech Stack
Features
Screenshots
Project Structure
Setup Instructions
Available Scripts
Environment Notes
Roadmap
License



🛠️ Tech Stack

LayerTechnologyFrameworkReact 18 (functional components + hooks)Build ToolVite 5Iconslucide-reactStylingPlain CSS with custom properties (design tokens), glassmorphism utility classesFontsOutfit & Plus Jakarta Sans (Google Fonts)State ManagementLocal React state (useState) lifted to root App.jsx, no external state libraryRoutingNone — tab-based conditional rendering (single-page dashboard)Package Managernpm

No backend, database, or external API is required to run this project — everything runs client-side.


✨ Features

📊 Dashboard


Real-time system overview: active students, flagged/high-risk count, average risk index
Connection stability snapshot (ping + packet loss)
Top risk-score ranked student list
Teacher grading workload table
Live critical alert feed with quick-jump to investigate


👁️ Live Monitor


Per-student deep-dive view with simulated webcam status panel
Face detection / gaze deviation / head direction indicators
Interactive keystroke & exam replay player (play/pause + scrub timeline)
Tab-switch and blocked-app violation activity timeline
Pending incident actions: Warn / Disqualify / Dismiss per alert


🧑‍🎓 Student Directory


Full searchable roster of all examinees
Status, subject, and risk-score visibility at a glance


📡 Network Dashboard


Live latency graph (last 10 telemetry pings) rendered as an animated SVG chart
Connection stability badge (Stable / Telemetric Spike)
Regional proctor node status board (US-East, EU-Central, AP-South)
Rolling connection log feed


⚙️ Infrastructure Hub (Settings)


Exam configuration panel (exam title, AI threat sensitivity, active AI checkers)
Broadcast exam rules to all connected client devices
Blocked application registry — add/remove apps that trigger instant alerts
Security Watch Queue — FIFO live telemetry processing feed
Smart auto-grading distribution tool (load-balances finished exams across available teachers)


🔁 Real-Time Event Simulator

A background engine (useEffect + setInterval) that, every ~2.8 seconds:


Randomly triggers tab switches, gaze deviations, face-loss events, blocked-app launches, and typing gaps
Updates each student's risk score accordingly
Pushes new entries into the alert center and system log
Fluctuates network ping/packet loss, occasionally simulating spikes
Occasionally auto-submits an active student's exam




📁 Project Structure

proctorgaze/
├── index.html                  # Single HTML entry point (mounts #root)
├── package.json                # Scripts & dependencies
├── package-lock.json           # Locked dependency versions
├── vite.config.js              # Vite + React plugin configuration
├── public/                     # Static assets (if any)
└── src/
    ├── main.jsx                 # React root mount (ReactDOM.createRoot)
    ├── App.jsx                  # Root component — owns all shared state + simulator loop
    ├── index.css                # Design tokens, glassmorphism utilities, animations
    └── components/
        ├── Dashboard.jsx         # System overview page
        ├── LiveMonitor.jsx       # Per-student live monitoring view
        ├── StudentDirectory.jsx  # Full student roster table
        ├── NetworkDashboard.jsx  # Latency graph & network node status
        └── InfrastructureHub.jsx # Settings, blocked apps, grading tool


🚀 Setup Instructions

Follow these steps exactly — no prior context needed.

1. Prerequisites

Make sure you have these installed:


Node.js v18.x or higher → Download here
npm v9.x or higher (comes bundled with Node.js)


Check your versions:

bashnode -v
npm -v

2. Clone the Repository

bashgit clone [ ADD_GITHUB_REPO_URL_HERE ]
cd proctorgaze

3. Install Dependencies

bashnpm install

This installs everything listed in package.json, including:


react, react-dom
lucide-react
vite, @vitejs/plugin-react (dev dependencies)


4. Run the Development Server

bashnpm run dev

Vite will start a local dev server — by default at:

http://localhost:3000

(Port is set in vite.config.js. If 3000 is already in use, Vite will prompt you to use another port, or you can change it directly in the config file.)

5. Build for Production

bashnpm run build

This generates an optimized, minified build inside a dist/ folder, ready for deployment.

6. Preview the Production Build Locally

bashnpm run preview

This serves the dist/ build locally so you can sanity-check it before deploying.


📜 Available Scripts

CommandDescriptionnpm run devStarts the Vite development server with hot module reloadnpm run buildBuilds the app for production into /distnpm run previewServes the production build locally for testing


🌐 Environment Notes


No .env file or environment variables are required — the project has no API keys, backend URL, or secrets to configure.
No database setup is needed.
Works in any modern browser (Chrome, Firefox, Edge, Safari). No special browser permissions are required by default since the real webcam integration is commented out in LiveMonitor.jsx.



🗺️ Roadmap

Ideas for extending this prototype into a production-ready system:


 Connect to a real backend (REST/WebSocket) to replace the simulated event engine
 Enable actual webcam access + face/gaze detection (the scaffold already exists, commented out in LiveMonitor.jsx)
 Add authentication for proctors/admins
 Add React Router for shareable URLs per tab/student
 Persist data with a real database instead of in-memory state
 Add automated tests (unit + integration)
 Deploy with CI/CD (e.g., GitHub Actions → Vercel/Netlify)



📄 License

[ ADD_LICENSE_HERE — e.g., MIT, or "Academic project — all rights reserved" ]


🙋 Support

If you run into setup issues, open an issue on the GitHub repository linked above, or reach out to [ ADD_CONTACT_EMAIL_HERE ].
