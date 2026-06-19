import React, { useState, useEffect , /*useRef*/  } from 'react';

// Uncomment useRef above when enabling real webcam feed
import { Play, Pause, AlertOctagon, Eye, RefreshCw, Volume2, ShieldAlert, Monitor, UserMinus, Keyboard } from 'lucide-react';

export default function LiveMonitor({ students, setStudents, alerts, setAlerts, addSystemLog }) {
  const activeStudents = students.filter(s => s.status === 'Examining');
  const [selectedStudentId, setSelectedStudentId] = useState(activeStudents[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(true);
  const [replayTime, setReplayTime] = useState(0);
  //  navigator.mediaDevices.getUserMedia({video: true})

  /* ==========================================================
   REAL WEBCAM IMPLEMENTATION (OPTIONAL)

   Uncomment this block to enable browser webcam access.

   Browser will request permission:
   "Allow camera access?"

   Future Flow:
   Webcam
      ↓
   Face Detection
      ↓
   Head Direction Tracking
      ↓
   Risk Score Engine
      ↓
   Alert Center
========================================================== */


// const videoRef = useRef(null);

// useEffect(() => {
//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: false
//       });

//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//       }
//     } catch (error) {
//       console.error('Camera access denied:', error);
//     }
//   };

//   startCamera();

//   return () => {
//     if (videoRef.current?.srcObject) {
//       const tracks = videoRef.current.srcObject.getTracks();
//       tracks.forEach(track => track.stop());
//     }
//   };
// }, []);



  useEffect(() => {
    if (!selectedStudentId && activeStudents.length > 0) {
      setSelectedStudentId(activeStudents[0].id);
    }
  }, [students, selectedStudentId, activeStudents]);

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setReplayTime(prev => (prev >= 100 ? 0 : prev + 1));
      }, 500);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const resolveAlert = (alertId, action) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'resolved', resolution: action } : a));
    addSystemLog(`Alert #${alertId} resolved as: ${action}`);
  };

  const getRiskColor = (score) => {
    if (score > 75) return 'var(--accent-danger)';
    if (score > 40) return 'var(--accent-warning)';
    return 'var(--accent-success)';
  };

  const getSimulatedKeystroke = (student, progress) => {
    if (!student) return 'Awaiting input stream...';
    const text = `const resolveExam = async () => {\n  // Let's implement exam solution\n  const result = await processInput();\n  console.log("Typing dynamic solution...");\n  // [GAP ANALYSIS: Idle for 15s]\n  if (result.isValid) {\n    return true;\n  }\n}`;
    const charsToShow = Math.floor((text.length * (progress / 100)));
    return text.substring(0, charsToShow) + (isPlaying ? '_' : '');
  };

  return (
    <div className="live-monitor animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '24px' }}>

      {/* LEFT COLUMN: Active Examinees List */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', height: 'calc(100vh - 120px)', overflowY: 'auto' }}>
        <h3 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldAlert size={18} style={{ color: 'var(--accent-primary)' }} />
          Active Examinees ({activeStudents.length})
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, overflowY: 'auto' }}>
          {activeStudents.map(student => (
            <button
              key={student.id}
              onClick={() => setSelectedStudentId(student.id)}
              style={{
                width: '100%',
                padding: '12px',
                background: student.id === selectedStudentId ? 'rgba(138, 43, 226, 0.15)' : 'rgba(22, 25, 34, 0.4)',
                border: student.id === selectedStudentId ? '1px solid var(--accent-primary)' : '1px solid var(--border-glass)',
                borderRadius: '12px',
                textAlign: 'left',
                cursor: 'pointer',
                color: 'var(--text-main)',
                transition: 'var(--transition-smooth)',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontWeight: '600', fontSize: '0.85rem' }}>{student.name}</span>
                <span className="dot dot-active"></span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>ID: {student.id}</span>
                <span style={{ color: getRiskColor(student.riskScore), fontWeight: '600' }}>Risk: {student.riskScore}%</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginTop: '8px', overflow: 'hidden' }}>
                <div style={{ width: `${student.riskScore}%`, height: '100%', background: getRiskColor(student.riskScore), transition: 'width 0.4s ease' }} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: 'calc(100vh - 120px)', overflowY: 'auto', paddingRight: '4px' }}>

        {selectedStudent ? (
          <>
            {/* Header: Student Risk Summary */}
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--accent-secondary)', fontWeight: '700', textTransform: 'uppercase' }}>Selected Monitor Feed</span>
                <h2 style={{ fontSize: '1.5rem', marginTop: '2px' }}>{selectedStudent.name}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Exam Session: ID-{selectedStudent.id} | Ping: {selectedStudent.latency}ms</p>
              </div>

              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Calculated Risk Score</div>
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: getRiskColor(selectedStudent.riskScore) }}>{selectedStudent.riskScore}%</div>
                </div>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(15,17,24,0.6)', border: `3px solid ${getRiskColor(selectedStudent.riskScore)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', color: getRiskColor(selectedStudent.riskScore) }}>
                  {selectedStudent.riskScore > 70 ? '⚠' : '✓'}
                </div>
              </div>
            </div>

            {/* FIX: Grid wrapping BOTH feed panels as siblings */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>

              {/* Webcam Feed Panel */}
              <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative' }}>
                <div className="flex-between">
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Eye size={16} style={{ color: 'var(--accent-primary)' }} /> Live Webcam Feed
                  </span>
                  <span className="badge badge-success" style={{ padding: '2px 8px', fontSize: '0.65rem' }}>Active</span>
                </div>

                {/* Camera Simulation Box */}
                <div style={{ width: '100%', height: '240px', background: '#090a0f', borderRadius: '12px', border: '1px solid var(--border-glass)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '6px' }}>
                    <span className="dot dot-critical" style={{ width: '6px', height: '6px' }}></span>
                    <span style={{ fontSize: '0.65rem', color: '#fff', fontWeight: '600' }}>REC</span>
                  </div>

                  <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <path d="M 20,40 L 20,20 L 40,20" stroke="var(--accent-secondary)" strokeWidth="2" fill="none" opacity="0.6"/>
                    <path d="M 320,40 L 320,20 L 300,20" stroke="var(--accent-secondary)" strokeWidth="2" fill="none" opacity="0.6"/>
                    <path d="M 20,200 L 20,220 L 40,220" stroke="var(--accent-secondary)" strokeWidth="2" fill="none" opacity="0.6"/>
                    <path d="M 320,200 L 320,220 L 300,220" stroke="var(--accent-secondary)" strokeWidth="2" fill="none" opacity="0.6"/>

                    {selectedStudent.faceDetected && (
                      <g>
                        <rect x="100" y="50" width="140" height="140" rx="10"
                          stroke={selectedStudent.headDirection === 'forward' ? 'var(--accent-success)' : 'var(--accent-warning)'}
                          strokeWidth="2" fill="none"
                          strokeDasharray={selectedStudent.headDirection === 'forward' ? "0" : "4"}
                          style={{ transition: 'stroke 0.3s' }}
                        />
                        <line x1="140" y1="100" x2={selectedStudent.headDirection === 'left' ? "110" : selectedStudent.headDirection === 'right' ? "170" : "140"} y2="100" stroke="var(--accent-secondary)" strokeWidth="1.5" />
                        <line x1="200" y1="100" x2={selectedStudent.headDirection === 'left' ? "170" : selectedStudent.headDirection === 'right' ? "230" : "200"} y2="100" stroke="var(--accent-secondary)" strokeWidth="1.5" />
                        <text x="105" y="44" fill={selectedStudent.headDirection === 'forward' ? 'var(--accent-success)' : 'var(--accent-warning)'} fontSize="10" fontFamily="var(--font-display)" fontWeight="bold">
                          {selectedStudent.headDirection === 'forward' ? 'HEAD: FORWARD' : `HEAD: ${selectedStudent.headDirection.toUpperCase()}`}
                        </text>
                      </g>
                    )}

                    {!selectedStudent.faceDetected && (
                      <g>
                        <text x="50%" y="50%" fill="var(--accent-danger)" textAnchor="middle" fontSize="14" fontWeight="bold">
                          ⚠ NO FACE DETECTED
                        </text>
                      </g>
                    )}
                  </svg>

                  <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(138,43,226,0.08) 0%, rgba(8,9,12,0.8) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dark)', fontSize: '0.8rem' }}>
                    {/* <video ref={videoRef}autoPlay playsInline muted style={{ width: '100%',height: '100%',objectFit: 'cover',borderRadius: '12px'}}/> */}
                  
                  </div>
                </div>

                {/* Sub-metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.8rem' }}>
                  <div className="glass-panel" style={{ padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Head Direction:</span>
                    <span style={{ fontWeight: '600', color: selectedStudent.headDirection === 'forward' ? 'var(--accent-success)' : 'var(--accent-warning)' }}>
                      {selectedStudent.headDirection.toUpperCase()}
                    </span>
                  </div>
                  <div className="glass-panel" style={{ padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)' }}>
                      <Volume2 size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      Noise:
                    </span>
                    <span style={{ fontWeight: '600', color: selectedStudent.riskScore > 65 ? 'var(--accent-danger)' : 'var(--accent-success)' }}>
                      {selectedStudent.riskScore > 65 ? 'HIGH' : 'NORMAL'}
                    </span>
                  </div>
                </div>
              </div>
              {/* ↑ END Webcam Panel */}

              {/* Keystroke / Replay Panel — sibling, not child, of webcam panel */}
              <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="flex-between">
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Keyboard size={16} style={{ color: 'var(--accent-secondary)' }} /> Interactive Exam Replay (Keystroke & Input Tracker)
                  </span>
                  <span className="badge badge-info" style={{ padding: '2px 8px', fontSize: '0.65rem' }}>Interactive</span>
                </div>

                <div style={{ width: '100%', height: '240px', background: '#050608', border: '1px solid var(--border-glass)', borderRadius: '12px', padding: '14px', fontFamily: 'Courier New, monospace', fontSize: '0.8rem', overflowY: 'auto', color: 'var(--accent-success)', position: 'relative' }}>
                  <div style={{ color: 'var(--text-dark)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px', marginBottom: '10px', fontSize: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>index.js - Active Code editor</span>
                    <span>Typing Speed: {selectedStudent.typingSpeed} WPM</span>
                  </div>
                  <pre style={{ whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                    {getSimulatedKeystroke(selectedStudent, replayTime)}
                  </pre>
                  {selectedStudent.timeGaps.some(g => g > 15) && (
                    <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: 'rgba(255, 170, 0, 0.15)', border: '1px solid var(--accent-warning)', padding: '6px 10px', borderRadius: '6px', fontSize: '0.7rem', color: 'var(--accent-warning)' }}>
                      ⚠ Key Idle Gap: {Math.max(...selectedStudent.timeGaps)}s
                    </div>
                  )}
                </div>

                {/* Playback Toolbar */}
                <div className="glass-panel" style={{ padding: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', borderRadius: '50%', width: '32px', height: '32px', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'var(--transition-smooth)' }}
                  >
                    {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                  </button>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>00:{Math.floor(replayTime / 2).toString().padStart(2, '0')}</span>
                    <input
                      type="range" min="0" max="100" value={replayTime}
                      onChange={(e) => setReplayTime(parseInt(e.target.value))}
                      style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', outline: 'none', cursor: 'pointer', accentColor: 'var(--accent-primary)' }}
                    />
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>00:50</span>
                  </div>
                </div>
              </div>
              {/* ↑ END Keystroke Panel */}

            </div>
            {/* ↑ END feeds grid */}

            {/* Bottom Row: Timeline & Alerts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>

              {/* Activity Violation Timeline */}
              <div className="glass-panel" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Monitor size={16} style={{ color: 'var(--accent-primary)' }} />
                  Activity Violation Timeline ({selectedStudent.name})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '240px', overflowY: 'auto', paddingRight: '4px' }}>
                  {selectedStudent.tabHistory.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '12px', borderLeft: '2px solid var(--border-glass)', paddingLeft: '14px', marginLeft: '6px', position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-5px', top: '4px', width: '8px', height: '8px', borderRadius: '50%', background: item.site.toLowerCase().includes('google') || item.site.toLowerCase().includes('portal') ? 'var(--accent-success)' : 'var(--accent-warning)' }} />
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>
                          Tab Switch: Switched to <span style={{ color: item.site.toLowerCase().includes('google') || item.site.toLowerCase().includes('portal') ? 'var(--accent-success)' : 'var(--accent-warning)' }}>{item.site}</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Time: {item.time} | Duration off-portal: {item.duration}s</div>
                      </div>
                    </div>
                  ))}

                  {selectedStudent.blockedAppsTriggered.map((app, idx) => (
                    <div key={`app-${idx}`} style={{ display: 'flex', gap: '12px', borderLeft: '2px solid var(--border-glass)', paddingLeft: '14px', marginLeft: '6px', position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-5px', top: '4px', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-danger)' }} />
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--accent-danger)' }}>
                          Blocked App Violations: Launched {app}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Trigger: Closed immediately by system scanner</div>
                      </div>
                    </div>
                  ))}

                  <div style={{ display: 'flex', gap: '12px', borderLeft: '2px solid var(--border-glass)', paddingLeft: '14px', marginLeft: '6px', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '-5px', top: '4px', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-success)' }} />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>Exam Started & Signed-in</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Security scan: ID Verified & Face registration locked</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pending Incident Actions */}
              <div className="glass-panel" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>Pending Incident Actions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '240px', overflowY: 'auto' }}>
                  {alerts.filter(a => a.student === selectedStudent.name && a.status === 'unresolved').length === 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100px', color: 'var(--text-muted)', textAlign: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '1.25rem' }}>🎉</span>
                      <span style={{ fontSize: '0.8rem' }}>No pending actions for this examinee.</span>
                    </div>
                  ) : (
                    alerts.filter(a => a.student === selectedStudent.name && a.status === 'unresolved').map(alert => (
                      <div key={alert.id} className="glass-panel" style={{ padding: '14px', background: 'rgba(255, 170, 0, 0.03)', border: '1px solid rgba(255, 170, 0, 0.15)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: '600', color: 'var(--accent-warning)', marginBottom: '4px' }}>
                          <span>{alert.type} Violation</span>
                          <span>{alert.time}</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', marginBottom: '10px' }}>{alert.message}</p>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem', background: 'var(--accent-danger)' }} onClick={() => resolveAlert(alert.id, 'Warned Student')}>Warn</button>
                          <button className="btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem', background: 'var(--accent-primary)' }} onClick={() => resolveAlert(alert.id, 'Disqualified')}>Disqualify</button>
                          <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => resolveAlert(alert.id, 'Dismissed')}>Dismiss</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
            {/* ↑ END bottom row */}
          </>
        ) : (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No active students to monitor.
          </div>
        )}

      </div>
      {/* ↑ END right column */}

    </div>
  );
}