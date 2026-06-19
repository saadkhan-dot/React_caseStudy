import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import LiveMonitor from './components/LiveMonitor';
import StudentDirectory from './components/StudentDirectory';
import InfrastructureHub from './components/InfrastructureHub';
import NetworkDashboard from './components/NetworkDashboard';
import { Eye, Users, Shield, Cpu, Activity, Settings, Bell, RefreshCw } from 'lucide-react';

const INITIAL_STUDENTS = [
  { id: 'STU-802', name: 'Alex Rivera', riskScore: 32, status: 'Examining', typingSpeed: 64, timeGaps: [1, 2, 4], tabHistory: [{ site: 'Exam Portal', duration: 180, time: '22:01:05' }], blockedAppsTriggered: [], faceDetected: true, gazeDeviation: false, headDirection: 'forward', subject: 'Cybersecurity 301', latency: 45 },
  { id: 'STU-441', name: 'Emma Watson', riskScore: 12, status: 'Examining', typingSpeed: 52, timeGaps: [2, 1], tabHistory: [{ site: 'Exam Portal', duration: 240, time: '22:00:45' }], blockedAppsTriggered: [], faceDetected: true, gazeDeviation: false, headDirection: 'forward', subject: 'Advanced Algebra', latency: 38 },
  { id: 'STU-982', name: 'Liam Carter', riskScore: 82, status: 'Examining', typingSpeed: 20, timeGaps: [12, 18, 4], tabHistory: [{ site: 'Exam Portal', duration: 40, time: '22:02:15' }, { site: 'google.com', duration: 35, time: '22:03:10' }], blockedAppsTriggered: ['Discord'], faceDetected: false, gazeDeviation: true, headDirection: 'left',  subject: 'Cybersecurity 301', latency: 145 },
  { id: 'STU-125', name: 'Chloe Bennett', riskScore: 45, status: 'Examining', typingSpeed: 71, timeGaps: [1, 3], tabHistory: [{ site: 'Exam Portal', duration: 200, time: '22:01:30' }, { site: 'Wikipedia', duration: 15, time: '22:03:50' }], blockedAppsTriggered: [], faceDetected: true, gazeDeviation: false, headDirection: 'forward',   subject: 'Intro to Java', latency: 42 },
  { id: 'STU-657', name: 'James Thompson', riskScore: 5, status: 'Examining', typingSpeed: 58, timeGaps: [2, 2], tabHistory: [{ site: 'Exam Portal', duration: 280, time: '22:00:15' }], blockedAppsTriggered: [], faceDetected: true, gazeDeviation: false, headDirection: 'forward',  subject: 'Advanced Algebra', latency: 32 },
  { id: 'STU-319', name: 'Sophia Loren', riskScore: 78, status: 'Examining', typingSpeed: 12, timeGaps: [5, 24], tabHistory: [{ site: 'Exam Portal', duration: 110, time: '22:02:00' }, { site: 'stackoverflow.com', duration: 55, time: '22:04:15' }], blockedAppsTriggered: [], faceDetected: true, gazeDeviation: true, headDirection: 'right',   subject: 'Intro to Java', latency: 55 }
];

const INITIAL_TEACHERS = [
  { name: 'Prof. Sarah Jenkins', status: 'Active', assignedCount: 2, avgTime: '5.2 mins' },
  { name: 'Dr. Marcus Vance', status: 'Busy', assignedCount: 5, avgTime: '8.4 mins' },
  { name: 'Prof. Elena Rostova', status: 'Active', assignedCount: 0, avgTime: '4.1 mins' }
];

const INITIAL_BLOCKED_APPS = ['Discord', 'ChatGPT', 'Slack', 'VS Code', 'Steam'];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [teachers, setTeachers] = useState(INITIAL_TEACHERS);
  const [blockedApps, setBlockedApps] = useState(INITIAL_BLOCKED_APPS);
  const [alerts, setAlerts] = useState([
    { id: 1, student: 'Liam Carter', type: 'Face Lost', message: 'Webcam feed reports student missing from boundary.', severity: 'critical', time: '22:03:20', status: 'unresolved' },
    { id: 2, student: 'Sophia Loren', type: 'Tab Switch', message: 'Switched off exam window to stackoverflow.com.', severity: 'warning', time: '22:04:15', status: 'unresolved' }
  ]);
  const [systemLogs, setSystemLogs] = useState([
    'System initialization successful.',
    'ProctorGaze AI filters calibrated to HIGH strictness.',
    'Monitoring database loaded: 6 examinees active.'
  ]);
  const [networkStats, setNetworkStats] = useState({ ping: 48, loss: 0 });
  const [securityQueue, setSecurityQueue] = useState([
    { id: 101, student: 'Alex Rivera', status: 'Verifying ID', detail: 'ID scan match process...' },
    { id: 102, student: 'Liam Carter', status: 'Checking Gaze', detail: 'Eye telemetry analyzer...' },
    { id: 103, student: 'Emma Watson', status: 'Ingesting Audio', detail: 'Calibrating baseline volume...' }
  ]);
  const [gradingAssignments, setGradingAssignments] = useState([]);

  // Logging function
  const addSystemLog = (msg) => {
    const time = new Date().toLocaleTimeString();
    setSystemLogs(prev => [`[${time}] ${msg}`, ...prev.slice(0, 49)]);
  };

  // REAL-TIME EVENT SIMULATOR LOOP
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Choose a random active student
      const activeList = students.filter(s => s.status === 'Examining');
      if (activeList.length === 0) return;
      const targetStudent = activeList[Math.floor(Math.random() * activeList.length)];

      // 2. Decide simulated behavior update
      const eventChance = Math.random();
      let updatedStudent = { ...targetStudent };
      let newAlert = null;

      // Randomize basic metrics (typing, latency)
      updatedStudent.typingSpeed = Math.floor(35 + Math.random() * 45);
      updatedStudent.latency = Math.floor(30 + Math.random() * 40);

      if (eventChance < 0.15) {
        // Tab switch simulation
        const randomSites = ['google.com', 'wikipedia.org', 'github.com', 'facebook.com', 'Exam Portal'];
        const chosenSite = randomSites[Math.floor(Math.random() * randomSites.length)];
        const isPortal = chosenSite === 'Exam Portal';
        
        const timestamp = new Date().toLocaleTimeString();
        updatedStudent.tabHistory = [
          { site: chosenSite, duration: isPortal ? 180 : Math.floor(5 + Math.random() * 40), time: timestamp },
          ...updatedStudent.tabHistory
        ];

        if (!isPortal) {
          updatedStudent.riskScore = Math.min(100, updatedStudent.riskScore + 15);
          newAlert = {
            id: Date.now(),
            student: updatedStudent.name,
            type: 'Tab Switch',
            message: `Switched exam tab to: ${chosenSite}`,
            severity: 'warning',
            time: timestamp,
            status: 'unresolved'
          };
          addSystemLog(`Tab switch: ${updatedStudent.name} switched to ${chosenSite}`);
        } else {
          addSystemLog(`Tab switch: ${updatedStudent.name} returned to Exam Portal`);
        }

      } else if (eventChance >= 0.15 && eventChance < 0.25) {
        // Gaze deviation
        updatedStudent.gazeDeviation = !updatedStudent.gazeDeviation;
        if (updatedStudent.gazeDeviation) {
          updatedStudent.riskScore = Math.min(100, updatedStudent.riskScore + 8);
          addSystemLog(`Gaze Track: Gaze deviation detected for ${updatedStudent.name}`);
        } else {
          addSystemLog(`Gaze Track: Gaze locked back to screen for ${updatedStudent.name}`);
        }

      } else if (eventChance >= 0.25 && eventChance < 0.32) {
        // Face detection trigger
        updatedStudent.faceDetected = !updatedStudent.faceDetected;
        if (!updatedStudent.faceDetected) {
          updatedStudent.riskScore = Math.min(100, updatedStudent.riskScore + 25);
          newAlert = {
            id: Date.now(),
            student: updatedStudent.name,
            type: 'Face Lost',
            message: 'Camera frame reports student body outside boundary box.',
            severity: 'critical',
            time: new Date().toLocaleTimeString(),
            status: 'unresolved'
          };
          addSystemLog(`Camera anomaly: ${updatedStudent.name} face missing from feed`);
        } else {
          addSystemLog(`Camera notice: ${updatedStudent.name} re-acquired inside feed frame`);
        }

      } else if (eventChance >= 0.32 && eventChance < 0.40) {
        // Blocked App violation simulation
        if (blockedApps.length > 0) {
          const launchedApp = blockedApps[Math.floor(Math.random() * blockedApps.length)];
          updatedStudent.blockedAppsTriggered = [...new Set([...updatedStudent.blockedAppsTriggered, launchedApp])];
          updatedStudent.riskScore = Math.min(100, updatedStudent.riskScore + 35);
          
          newAlert = {
            id: Date.now(),
            student: updatedStudent.name,
            type: 'Blocked App',
            message: `Security scanner flagged forbidden program launch: ${launchedApp}`,
            severity: 'critical',
            time: new Date().toLocaleTimeString(),
            status: 'unresolved'
          };
          addSystemLog(`Security Alarm: Blocked application "${launchedApp}" opened by ${updatedStudent.name}`);
        }

      } else if (eventChance >= 0.40 && eventChance < 0.45) {
        // Simulated Typing Gap (big time gap)
        updatedStudent.typingSpeed = 0;
        updatedStudent.timeGaps = [...updatedStudent.timeGaps, Math.floor(15 + Math.random() * 30)];
        updatedStudent.riskScore = Math.min(100, updatedStudent.riskScore + 5);
        addSystemLog(`Behavior audit: ${updatedStudent.name} typing pause gap exceeded 15s`);
      }

      // 3. Update students roster state
      setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));

      // 4. Inject new alert if triggered
      if (newAlert) {
        setAlerts(prev => [newAlert, ...prev]);
      }

      // 5. Shift and update Security Watch Queue (FIFO stack)
      setSecurityQueue(prev => {
        const nextQueue = [...prev.slice(1)];
        // Add a new job
        const randomAuditees = students.filter(s => s.status === 'Examining');
        if (randomAuditees.length > 0) {
          const nextStudent = randomAuditees[Math.floor(Math.random() * randomAuditees.length)];
          const tasks = [
            { status: 'Checking Gaze', detail: 'Recalculating gaze vector...' },
            { status: 'Verifying ID', detail: 'Running student roster check...' },
            { status: 'Ingesting Audio', detail: 'Audio voiceprint analysis...' },
            { status: 'Auditing Keystrokes', detail: 'Verifying typing gap logs...' }
          ];
          const chosenTask = tasks[Math.floor(Math.random() * tasks.length)];
          nextQueue.push({
            id: Date.now() + Math.floor(Math.random()*100),
            student: nextStudent.name,
            status: chosenTask.status,
            detail: chosenTask.detail
          });
        }
        return nextQueue;
      });

      // 6. Fluctuate server connection metrics
      setNetworkStats(prev => {
        const pingFluctuation = Math.floor(40 + Math.random() * 20);
        // Randomly simulate connection spikes
        const isSpike = Math.random() < 0.08;
        return {
          ping: isSpike ? Math.floor(180 + Math.random() * 50) : pingFluctuation,
          loss: isSpike ? Math.floor(1 + Math.random() * 3) : 0
        };
      });

      // 7. Simulating auto test submission (every ~45s)
      if (Math.random() < 0.05) {
        const randomActive = students.filter(s => s.status === 'Examining');
        if (randomActive.length > 1) {
          const submitStudent = randomActive[0];
          setStudents(prev => prev.map(s => s.id === submitStudent.id ? { ...s, status: 'Finished', riskScore: s.riskScore } : s));
          addSystemLog(`Session finished: ${submitStudent.name} submitted their finished test.`);
        }
      }

    }, 2800);

    return () => clearInterval(interval);
  }, [students, blockedApps]);

  const unresolvedAlertCount = alerts.filter(a => a.status === 'unresolved').length;

  return (
    <div className="app-container">
      {/* SIDEBAR NAVIGATION */}
      <aside style={{
        width: '280px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-glass)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 16px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Logo and Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '8px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-glow)'
            }}>
              <Shield size={20} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '1.2rem', fontWeight: '700', letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ProctorGaze
              </h1>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Control Panel</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <button
              onClick={() => setActiveTab('dashboard')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 16px',
                border: 'none',
                borderRadius: '10px',
                background: activeTab === 'dashboard' ? 'rgba(138, 43, 226, 0.12)' : 'transparent',
                color: activeTab === 'dashboard' ? 'var(--text-main)' : 'var(--text-muted)',
                fontWeight: activeTab === 'dashboard' ? '600' : '500',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'var(--transition-smooth)'
              }}
            >
              <Cpu size={18} style={{ color: activeTab === 'dashboard' ? 'var(--accent-primary)' : 'var(--text-dark)' }} />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('monitor')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 16px',
                border: 'none',
                borderRadius: '10px',
                background: activeTab === 'monitor' ? 'rgba(138, 43, 226, 0.12)' : 'transparent',
                color: activeTab === 'monitor' ? 'var(--text-main)' : 'var(--text-muted)',
                fontWeight: activeTab === 'monitor' ? '600' : '500',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'var(--transition-smooth)'
              }}
            >
              <Eye size={18} style={{ color: activeTab === 'monitor' ? 'var(--accent-primary)' : 'var(--text-dark)' }} />
              Live Monitor
            </button>

            <button
              onClick={() => setActiveTab('students')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 16px',
                border: 'none',
                borderRadius: '10px',
                background: activeTab === 'students' ? 'rgba(138, 43, 226, 0.12)' : 'transparent',
                color: activeTab === 'students' ? 'var(--text-main)' : 'var(--text-muted)',
                fontWeight: activeTab === 'students' ? '600' : '500',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'var(--transition-smooth)'
              }}
            >
              <Users size={18} style={{ color: activeTab === 'students' ? 'var(--accent-primary)' : 'var(--text-dark)' }} />
              Student Directory
            </button>

            <button
              onClick={() => setActiveTab('network')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 16px',
                border: 'none',
                borderRadius: '10px',
                background: activeTab === 'network' ? 'rgba(138, 43, 226, 0.12)' : 'transparent',
                color: activeTab === 'network' ? 'var(--text-main)' : 'var(--text-muted)',
                fontWeight: activeTab === 'network' ? '600' : '500',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'var(--transition-smooth)'
              }}
            >
              <Activity size={18} style={{ color: activeTab === 'network' ? 'var(--accent-primary)' : 'var(--text-dark)' }} />
              Network Metrics
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 16px',
                border: 'none',
                borderRadius: '10px',
                background: activeTab === 'settings' ? 'rgba(138, 43, 226, 0.12)' : 'transparent',
                color: activeTab === 'settings' ? 'var(--text-main)' : 'var(--text-muted)',
                fontWeight: activeTab === 'settings' ? '600' : '500',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'var(--transition-smooth)'
              }}
            >
              <Settings size={18} style={{ color: activeTab === 'settings' ? 'var(--accent-primary)' : 'var(--text-dark)' }} />
              Config Settings
            </button>
          </nav>
        </div>

        {/* Footer Area: Version / Mode info */}
        <div className="glass-panel" style={{ padding: '14px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-glass)', borderRadius: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>
            <span>Telemetry Mode</span>
            <span style={{ color: 'var(--accent-secondary)' }}>React + Vite</span>
          </div>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-dark)', marginTop: '4px' }}>v1.1.0 • Secure Session</p>
        </div>
      </aside>

      {/* MAIN CONTENT FRAME */}
      <main className="main-content">
        
        {/* TOP STATUS BAR */}
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '32px',
          borderBottom: '1px solid var(--border-glass)',
          paddingBottom: '20px'
        }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>ProctorGaze Console</h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Online exam surveillance control deck</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            
            {/* Live active review alert count */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => setActiveTab('monitor')}>
              <div style={{
                padding: '8px',
                background: unresolvedAlertCount > 0 ? 'rgba(255, 51, 102, 0.1)' : 'rgba(22, 25, 34, 0.6)',
                border: '1px solid var(--border-glass)',
                borderRadius: '8px',
                color: unresolvedAlertCount > 0 ? 'var(--accent-danger)' : 'var(--text-main)'
              }}>
                <Bell size={18} />
              </div>
              {unresolvedAlertCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'var(--accent-danger)',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 'bold',
                  padding: '2px 6px',
                  borderRadius: '9999px',
                  boxShadow: '0 0 10px rgba(255, 51, 102, 0.5)'
                }}>
                  {unresolvedAlertCount}
                </span>
              )}
            </div>

            {/* Quick telemetry indicators */}
            <div style={{ display: 'flex', gap: '14px', fontSize: '0.8rem', borderLeft: '1px solid var(--border-glass)', paddingLeft: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: 'var(--text-dark)' }}>Surveillance Node</span>
                <span style={{ fontWeight: '600', color: 'var(--accent-success)' }}>Secure</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: 'var(--text-dark)' }}>Total Telemetry</span>
                <span style={{ fontWeight: '600' }}>{students.length} active</span>
              </div>
            </div>
          </div>
        </header>

        {/* RENDER VIEW BASED ON TAB */}
        {activeTab === 'dashboard' && (
          <Dashboard
            students={students}
            alerts={alerts}
            networkStats={networkStats}
            teachers={teachers}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'monitor' && (
          <LiveMonitor
            students={students}
            setStudents={setStudents}
            alerts={alerts}
            setAlerts={setAlerts}
            addSystemLog={addSystemLog}
          />
        )}

        {activeTab === 'students' && (
          <StudentDirectory
            students={students}
            addSystemLog={addSystemLog}
          />
        )}

        {activeTab === 'network' && (
          <NetworkDashboard
            networkStats={networkStats}
            addSystemLog={addSystemLog}
          />
        )}

        {activeTab === 'settings' && (
          <InfrastructureHub
            blockedApps={blockedApps}
            setBlockedApps={setBlockedApps}
            securityQueue={securityQueue}
            teachers={teachers}
            setTeachers={setTeachers}
            students={students}
            setStudents={setStudents}
            addSystemLog={addSystemLog}
            gradingAssignments={gradingAssignments}
            setGradingAssignments={setGradingAssignments}
          />
        )}

        {/* BOTTOM REAL-TIME EVENT STREAM TELEMETRY BAR */}
        <section className="glass-panel animate-fade-in" style={{ marginTop: '32px', padding: '16px' }}>
          <h3 style={{ fontSize: '0.85rem', marginBottom: '8px', color: 'var(--accent-primary-hover)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <RefreshCw size={12} className="animate-spin" /> Live Central Surveillance Log Ingest
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '100px', overflowY: 'auto', fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {systemLogs.map((log, idx) => (
              <div key={idx}>{log}</div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
