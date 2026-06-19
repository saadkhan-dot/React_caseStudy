import React from 'react';
import { Users, AlertTriangle, Activity, ShieldCheck, UserCheck, TrendingUp } from 'lucide-react';

export default function Dashboard({ students, alerts, networkStats, teachers, setActiveTab }) {
  const activeStudents = students.filter(s => s.status === 'Examining');
  const finishedStudents = students.filter(s => s.status === 'Finished');
  const flaggedCount = students.filter(s => s.riskScore > 60).length;
  const avgRisk = Math.round(students.reduce((acc, curr) => acc + curr.riskScore, 0) / (students.length || 1));

  // Recent unresolved critical alerts
  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && a.status === 'unresolved').slice(0, 5);

  return (
    <div className="dashboard-view animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="flex-between">
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '4px', background: 'linear-gradient(to right, #fff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            System Overview
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time ProctorGaze security monitoring panel metrics</p>
        </div>
        <div className="flex-align-center">
          <div className="glass-panel" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderLeft: '4px solid var(--accent-success)' }}>
            <span className="dot dot-active"></span>
            <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--accent-success)' }}>LIVE SIMULATOR ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Grid: 4 Top Widget Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <div className="glass-panel" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>Active Students</span>
            <div style={{ color: 'var(--accent-secondary)', background: 'rgba(0, 229, 255, 0.1)', padding: '8px', borderRadius: '12px' }}>
              <Users size={20} />
            </div>
          </div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '700', marginBottom: '4px' }}>{activeStudents.length}</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: 'var(--accent-success)', fontWeight: '600' }}>{finishedStudents.length} finished</span> review pending
          </span>
        </div>

        <div className="glass-panel" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>Flagged / High Risk</span>
            <div style={{ color: 'var(--accent-danger)', background: 'rgba(255, 51, 102, 0.1)', padding: '8px', borderRadius: '12px' }}>
              <AlertTriangle size={20} />
            </div>
          </div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '700', marginBottom: '4px', color: flaggedCount > 0 ? 'var(--accent-danger)' : 'var(--text-main)' }}>
            {flaggedCount}
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Risk Index: <span style={{ color: avgRisk > 50 ? 'var(--accent-warning)' : 'var(--accent-success)', fontWeight: '600' }}>{avgRisk}% avg</span>
          </span>
        </div>

        <div className="glass-panel" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>Connection Stability</span>
            <div style={{ color: 'var(--accent-secondary)', background: 'rgba(0, 229, 255, 0.1)', padding: '8px', borderRadius: '12px' }}>
              <Activity size={20} />
            </div>
          </div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '700', marginBottom: '4px' }}>{networkStats.ping}ms</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Packet Loss: <span style={{ color: networkStats.loss > 0 ? 'var(--accent-danger)' : 'var(--accent-success)', fontWeight: '600' }}>{networkStats.loss}%</span>
          </span>
        </div>

        <div className="glass-panel" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>System Status</span>
            <div style={{ color: 'var(--accent-success)', background: 'rgba(0, 230, 118, 0.1)', padding: '8px', borderRadius: '12px' }}>
              <ShieldCheck size={20} />
            </div>
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '8px', color: 'var(--accent-success)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            SECURE
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            AI threat filters fully operational
          </span>
        </div>
      </div>

      {/* Main Grid: Visual telemetry & Critical alerts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'start' }}>
        
        {/* Left Side: Exam Statistics Charts & Teacher Workloads */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Risk Level Ranker preview card */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div className="flex-between" style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <TrendingUp size={18} style={{ color: 'var(--accent-primary)' }} />
                <h3 style={{ fontSize: '1.1rem' }}>Top Risk Score Ranker</h3>
              </div>
              <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => setActiveTab('students')}>
                View Directory
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {students.slice(0, 4).map((student) => (
                <div key={student.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(22, 25, 34, 0.4)', borderRadius: '12px', borderLeft: `4px solid ${student.riskScore > 75 ? 'var(--accent-danger)' : student.riskScore > 40 ? 'var(--accent-warning)' : 'var(--accent-success)'}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--accent-primary-hover)' }}>
                      {student.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{student.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {student.id} | Status: <span style={{ color: student.status === 'Examining' ? 'var(--accent-secondary)' : 'var(--text-muted)' }}>{student.status}</span></div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1rem', fontWeight: '700', color: student.riskScore > 75 ? 'var(--accent-danger)' : student.riskScore > 40 ? 'var(--accent-warning)' : 'var(--accent-success)' }}>
                      {student.riskScore}%
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Risk Index</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Teacher Workload / Grading Queue */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div className="flex-between" style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <UserCheck size={18} style={{ color: 'var(--accent-secondary)' }} />
                <h3 style={{ fontSize: '1.1rem' }}>Grading Assignment Hub</h3>
              </div>
              <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => setActiveTab('settings')}>
                Config Settings
              </button>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '10px' }}>Evaluator</th>
                    <th style={{ padding: '10px' }}>Status</th>
                    <th style={{ padding: '10px' }}>Queue Size</th>
                    <th style={{ padding: '10px' }}>Avg Time / Review</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((teacher, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.02)' }}>
                      <td style={{ padding: '12px 10px', fontWeight: '500' }}>{teacher.name}</td>
                      <td style={{ padding: '12px 10px' }}>
                        <span className={`badge ${teacher.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                          {teacher.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px 10px', fontWeight: '600' }}>{teacher.assignedCount} papers</td>
                      <td style={{ padding: '12px 10px', color: 'var(--text-muted)' }}>{teacher.avgTime || '6.5 mins'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Side: Live Alert Stream */}
        <div className="glass-panel" style={{ padding: '24px', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <div className="dot dot-critical" style={{ width: '10px', height: '10px' }}></div>
            <h3 style={{ fontSize: '1.1rem' }}>Live Alert Center</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1, overflowY: 'auto', maxHeight: '420px', paddingRight: '4px' }}>
            {criticalAlerts.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', flex: 1, color: 'var(--text-muted)', textAlign: 'center', gap: '12px', padding: '40px 0' }}>
                <ShieldCheck size={36} style={{ color: 'var(--accent-success)' }} />
                <div>
                  <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>No Critical Violations</div>
                  <div style={{ fontSize: '0.8rem' }}>Monitoring streams are clean and verified.</div>
                </div>
              </div>
            ) : (
              criticalAlerts.map((alert) => (
                <div key={alert.id} className="glass-panel" style={{ padding: '16px', background: 'rgba(255, 51, 102, 0.03)', border: '1px solid rgba(255, 51, 102, 0.15)', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--accent-danger)' }}>{alert.type}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{alert.time}</span>
                  </div>
                  <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>{alert.student}</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{alert.message}</p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                    <button className="btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem', background: 'var(--accent-danger)' }} onClick={() => setActiveTab('monitor')}>
                      Investigate
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
