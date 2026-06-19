import React, { useState } from 'react';
import { Settings, ShieldAlert, Cpu, Award, Plus, Trash2, Send, Check } from 'lucide-react';

export default function InfrastructureHub({
  blockedApps,
  setBlockedApps,
  securityQueue,
  teachers,
  setTeachers,
  students,
  setStudents,
  addSystemLog,
  gradingAssignments,
  setGradingAssignments
}) {
  // Test Setting Hub parameters
  const [examName, setExamName] = useState('Cybersecurity Final Exam');
  const [sensitivity, setSensitivity] = useState('High');
  const [gazeTracking, setGazeTracking] = useState(true);
  const [audioTracking, setAudioTracking] = useState(true);
  const [tabTracking, setTabTracking] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Blocked App state
  const [newAppInput, setNewAppInput] = useState('');

  // Add App
  const handleAddApp = (e) => {
    e.preventDefault();
    const app = newAppInput.trim();
    if (!app) return;
    if (blockedApps.includes(app)) return;

    setBlockedApps([...blockedApps, app]);
    setNewAppInput('');
    addSystemLog(`Blocked App List updated: added "${app}"`);
  };

  // Remove App
  const handleRemoveApp = (appToRemove) => {
    setBlockedApps(blockedApps.filter(app => app !== appToRemove));
    addSystemLog(`Blocked App List updated: removed "${appToRemove}"`);
  };

  // Broadcast Settings
  const handleBroadcastSettings = () => {
    setIsSyncing(true);
    addSystemLog(`Broadcasting new exam rules: Sensitivity=${sensitivity}, Gaze=${gazeTracking}, Audio=${audioTracking}, Tab=${tabTracking}`);
    setTimeout(() => {
      setIsSyncing(false);
      alert('Exam configuration broadcasted successfully to all active client devices!');
    }, 1200);
  };

  // Auto Grading Distribution Tool
  const handleAutoGrading = () => {
    // Find students whose status is 'Finished' and not yet graded (not yet assigned)
    const finishedStudents = students.filter(s => s.status === 'Finished' && !gradingAssignments.some(ga => ga.student === s.name));
    
    if (finishedStudents.length === 0) {
      alert('No pending completed exams left to distribute for grading!');
      return;
    }

    let updatedAssignments = [...gradingAssignments];
    let updatedTeachers = [...teachers];
    let updatedStudents = [...students];

    finishedStudents.forEach(student => {
      // Find teacher with lowest workload (assignedCount) who is active
      const activeTeachers = updatedTeachers.filter(t => t.status === 'Active');
      if (activeTeachers.length === 0) return;

      activeTeachers.sort((a, b) => a.assignedCount - b.assignedCount);
      const chosenTeacher = activeTeachers[0];

      // Create assignment
      const newAssignment = {
        id: `SUB-${Math.floor(100 + Math.random() * 900)}`,
        student: student.name,
        teacher: chosenTeacher.name,
        time: new Date().toLocaleTimeString()
      };

      updatedAssignments.push(newAssignment);
      
      // Update teacher's count
      updatedTeachers = updatedTeachers.map(t => 
        t.name === chosenTeacher.name ? { ...t, assignedCount: t.assignedCount + 1 } : t
      );

      addSystemLog(`Grading Tool: Automatically assigned finished exam of ${student.name} to ${chosenTeacher.name}`);
    });

    setGradingAssignments(updatedAssignments);
    setTeachers(updatedTeachers);
    
    alert(`Successfully distributed ${finishedStudents.length} finished exams to instructors!`);
  };

  return (
    <div className="infrastructure-hub animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
      
      {/* LEFT COLUMN: Test Settings & Blocked App List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Test Setting Hub */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Settings size={18} style={{ color: 'var(--accent-primary)' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Test Setting Hub</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Exam Title</label>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                className="custom-input"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AI Threat Sensitivity</label>
                <select
                  value={sensitivity}
                  onChange={(e) => setSensitivity(e.target.value)}
                  className="custom-input"
                  style={{ background: 'var(--bg-tertiary)' }}
                >
                  <option value="Low">Low (Fewer false positives)</option>
                  <option value="Medium">Medium (Balanced)</option>
                  <option value="High">High (Strict monitoring)</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', justifySelf: 'center', justifyContent: 'center', gap: '8px' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active AI Checkers</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={gazeTracking} onChange={(e) => setGazeTracking(e.target.checked)} />
                    Gaze Tracking
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={audioTracking} onChange={(e) => setAudioTracking(e.target.checked)} />
                    Audio Frequency
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={tabTracking} onChange={(e) => setTabTracking(e.target.checked)} />
                    Tab Logging
                  </label>
                </div>
              </div>
            </div>

            <button
              onClick={handleBroadcastSettings}
              className="btn-primary"
              disabled={isSyncing}
              style={{ alignSelf: 'flex-start', marginTop: '10px' }}
            >
              {isSyncing ? (
                <>Syncing rule sets...</>
              ) : (
                <>
                  <Send size={14} /> Broadcast Rules to Client Devices
                </>
              )}
            </button>
          </div>
        </div>

        {/* Blocked App List */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <ShieldAlert size={18} style={{ color: 'var(--accent-danger)' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Blocked Application Registry</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '16px' }}>
            Blacklisted processes. Launching these triggers instant high-priority alerts.
          </p>

          <form onSubmit={handleAddApp} style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
            <input
              type="text"
              placeholder="Process name (e.g. Teams, Skype)"
              value={newAppInput}
              onChange={(e) => setNewAppInput(e.target.value)}
              className="custom-input"
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '10px 16px' }}>
              <Plus size={16} /> Add App
            </button>
          </form>

          {/* Grid display of blocked apps */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {blockedApps.map(app => (
              <span
                key={app}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(255, 51, 102, 0.08)',
                  border: '1px solid rgba(255, 51, 102, 0.2)',
                  color: 'var(--accent-danger)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: '500'
                }}
              >
                {app}
                <button
                  onClick={() => handleRemoveApp(app)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--accent-danger)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  <Trash2 size={12} />
                </button>
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Security Watch Queue & Grading Assignment Tool */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Security Watch Queue */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Cpu size={18} style={{ color: 'var(--accent-secondary)' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Security Watch Queue (FIFO Feed Stream)</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '16px' }}>
            Real-time feed ingestion stack processing active telemetry
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {securityQueue.map((item, index) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px',
                  background: index === 0 ? 'rgba(0, 229, 255, 0.08)' : 'rgba(22, 25, 34, 0.4)',
                  border: index === 0 ? '1px solid var(--accent-secondary)' : '1px solid var(--border-glass)',
                  borderRadius: '10px',
                  position: 'relative'
                }}
              >
                {index === 0 && (
                  <span style={{ position: 'absolute', top: '-6px', left: '10px', background: 'var(--accent-secondary)', color: 'var(--bg-primary)', fontSize: '0.6rem', fontWeight: 'bold', padding: '1px 5px', borderRadius: '4px' }}>
                    PROCESSING
                  </span>
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: index === 0 ? 'var(--accent-secondary)' : 'var(--text-dark)' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{item.student}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Task: {item.detail}</div>
                  </div>
                </div>

                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Grading Assignment Tool */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Award size={18} style={{ color: 'var(--accent-success)' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Grading Assignment Smart Tool</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '16px' }}>
            Distribute completed exams to available teaching staff to optimize evaluation queue
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Completed Exams (Review Pending):</span>
              <span style={{ fontWeight: '700', color: 'var(--accent-success)' }}>
                {students.filter(s => s.status === 'Finished' && !gradingAssignments.some(ga => ga.student === s.name)).length} papers
              </span>
            </div>

            {/* Render active grading distributions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '160px', overflowY: 'auto' }}>
              {gradingAssignments.length === 0 ? (
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dark)', textAlign: 'center', padding: '10px' }}>No active grading assignments created yet.</span>
              ) : (
                gradingAssignments.map((ga, idx) => (
                  <div key={idx} style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '6px', fontSize: '0.75rem' }}>
                    <span>{ga.student} &rarr; <b>{ga.teacher}</b></span>
                    <span style={{ color: 'var(--text-muted)' }}>ID: {ga.id}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={handleAutoGrading}
            className="btn-primary"
            style={{ width: '100%', background: 'var(--accent-success)', justifyContent: 'center' }}
          >
            <Check size={16} /> Route Finished Exams to Evaluators
          </button>
        </div>

      </div>

    </div>
  );
}
