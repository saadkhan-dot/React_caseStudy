import React, { useState } from 'react';
import { Search, CheckCircle, AlertOctagon, UserPlus, FileText, ArrowUpDown, Filter } from 'lucide-react';

export default function StudentDirectory({ students, addSystemLog }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [sortBy, setSortBy] = useState('riskDesc'); // riskDesc, riskAsc, nameAsc
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  
  // Student ID Checker state
  const [verifyIdInput, setVerifyIdInput] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Handlers
  const handleVerifyId = (e) => {
    e.preventDefault();
    const cleanId = verifyIdInput.trim().toUpperCase();
    if (!cleanId) return;

    // Search in simulated roster
    const match = students.find(s => s.id === cleanId);
    if (match) {
      setVerificationResult({
        status: 'verified',
        student: match,
        message: `Match Found! Student is registered for ${match.subject || 'Cybersecurity 301'}.`
      });
      addSystemLog(`ID Checked: ${cleanId} successfully verified for ${match.name}`);
    } else {
      // Check if it matches a predefined unregistered pattern or just return not found
      setVerificationResult({
        status: 'failed',
        message: `No registered student matches ID: ${cleanId}. Access blocked.`
      });
      addSystemLog(`ID Checked: Verification FAILED for ${cleanId}`);
    }
  };

  // Filter & Sort
  const filteredStudents = students
    .filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            student.id.toLowerCase().includes(searchTerm.toLowerCase());
      if (riskFilter === 'all') return matchesSearch;
      if (riskFilter === 'critical') return matchesSearch && student.riskScore > 75;
      if (riskFilter === 'warning') return matchesSearch && student.riskScore > 40 && student.riskScore <= 75;
      if (riskFilter === 'normal') return matchesSearch && student.riskScore <= 40;
      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'riskDesc') return b.riskScore - a.riskScore;
      if (sortBy === 'riskAsc') return a.riskScore - b.riskScore;
      if (sortBy === 'nameAsc') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="student-directory animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
      
      {/* LEFT PANEL: Student Search, Risk Score Ranker, and List */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>Student Directory & Risk Ranker</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Search examinees, check risk hierarchies, and view tab histories</p>
        </div>

        {/* Toolbar: Search, Filter, Sort */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '180px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} />
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="custom-input"
              style={{ width: '100%', paddingLeft: '36px' }}
            />
          </div>

          {/* Risk Level Filter */}
          <div className="custom-input" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 10px' }}>
            <Filter size={14} style={{ color: 'var(--text-dark)' }} />
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              <option value="all" style={{ background: 'var(--bg-secondary)' }}>All Risk Levels</option>
              <option value="critical" style={{ background: 'var(--bg-secondary)' }}>Critical (&gt;75%)</option>
              <option value="warning" style={{ background: 'var(--bg-secondary)' }}>Warning (40%-75%)</option>
              <option value="normal" style={{ background: 'var(--bg-secondary)' }}>Normal (&lt;40%)</option>
            </select>
          </div>

          {/* Sort selection */}
          <div className="custom-input" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 10px' }}>
            <ArrowUpDown size={14} style={{ color: 'var(--text-dark)' }} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              <option value="riskDesc" style={{ background: 'var(--bg-secondary)' }}>Risk: High to Low</option>
              <option value="riskAsc" style={{ background: 'var(--bg-secondary)' }}>Risk: Low to High</option>
              <option value="nameAsc" style={{ background: 'var(--bg-secondary)' }}>Name: A-Z</option>
            </select>
          </div>
        </div>

        {/* Students Table / Grid */}
        <div style={{ flex: 1, overflowY: 'auto', maxHeight: '480px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredStudents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              No examinees match your filter criteria.
            </div>
          ) : (
            filteredStudents.map(student => (
              <div
                key={student.id}
                onClick={() => setSelectedStudentId(student.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: student.id === selectedStudentId ? 'rgba(138, 43, 226, 0.12)' : 'rgba(22, 25, 34, 0.3)',
                  border: student.id === selectedStudentId ? '1px solid var(--accent-primary)' : '1px solid var(--border-glass)',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'var(--bg-tertiary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '0.85rem',
                    color: 'var(--accent-secondary)'
                  }}>
                    {student.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{student.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {student.id} | Subject: {student.subject || 'Cybersecurity'}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <span className={`badge ${student.status === 'Examining' ? 'badge-info' : student.status === 'Finished' ? 'badge-success' : 'badge-warning'}`}>
                    {student.status}
                  </span>
                  <div style={{ textAlign: 'right', minWidth: '60px' }}>
                    <div style={{
                      fontWeight: '700',
                      color: student.riskScore > 75 ? 'var(--accent-danger)' : student.riskScore > 40 ? 'var(--accent-warning)' : 'var(--accent-success)'
                    }}>
                      {student.riskScore}%
                    </div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Risk Index</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Student Details, Tab Change History & Student ID Checker */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Student ID Checker Module */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UserPlus size={16} style={{ color: 'var(--accent-secondary)' }} />
            Student ID Verification Tool
          </h3>
          
          <form onSubmit={handleVerifyId} style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
            <input
              type="text"
              placeholder="Enter Student ID (e.g. STU-802)"
              value={verifyIdInput}
              onChange={(e) => setVerifyIdInput(e.target.value)}
              className="custom-input"
              style={{ flex: 1, textTransform: 'uppercase' }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '8px 16px' }}>
              Verify ID
            </button>
          </form>

          {/* Roster Auto-verify helper buttons */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>Test IDs:</span>
            {students.slice(0, 3).map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => setVerifyIdInput(s.id)}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-glass)', borderRadius: '4px', padding: '2px 6px', fontSize: '0.7rem', color: 'var(--accent-secondary)', cursor: 'pointer' }}
              >
                {s.id}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setVerifyIdInput('STU-FAKE')}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-glass)', borderRadius: '4px', padding: '2px 6px', fontSize: '0.7rem', color: 'var(--accent-danger)', cursor: 'pointer' }}
            >
              Invalid ID
            </button>
          </div>

          {verificationResult && (
            <div className="glass-panel" style={{
              padding: '12px 16px',
              background: verificationResult.status === 'verified' ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255, 51, 102, 0.05)',
              borderColor: verificationResult.status === 'verified' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 51, 102, 0.2)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}>
              {verificationResult.status === 'verified' ? (
                <CheckCircle size={20} style={{ color: 'var(--accent-success)', flexShrink: 0 }} />
              ) : (
                <AlertOctagon size={20} style={{ color: 'var(--accent-danger)', flexShrink: 0 }} />
              )}
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: '600', color: verificationResult.status === 'verified' ? 'var(--accent-success)' : 'var(--accent-danger)' }}>
                  {verificationResult.status === 'verified' ? 'ID VERIFIED' : 'ACCESS DENIED'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {verificationResult.message}
                </div>
                {verificationResult.status === 'verified' && (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    <button type="button" className="btn-primary" style={{ padding: '3px 8px', fontSize: '0.7rem', background: 'var(--accent-success)' }} onClick={() => setVerificationResult(null)}>
                      Allow Entry
                    </button>
                    <button type="button" className="btn-secondary" style={{ padding: '3px 8px', fontSize: '0.7rem' }} onClick={() => setVerificationResult(null)}>
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Selected Student Details & Tab History */}
        {selectedStudent ? (
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="flex-between" style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Detailed Audit Profile</span>
                <h3 style={{ fontSize: '1.1rem' }}>{selectedStudent.name}</h3>
              </div>
              <span className="badge badge-info">{selectedStudent.id}</span>
            </div>

            {/* Profile Overview Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ color: 'var(--text-dark)' }}>Exam Status</span>
                <span style={{ fontWeight: '600' }}>{selectedStudent.status}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ color: 'var(--text-dark)' }}>Current Risk</span>
                <span style={{ fontWeight: '600', color: selectedStudent.riskScore > 75 ? 'var(--accent-danger)' : selectedStudent.riskScore > 40 ? 'var(--accent-warning)' : 'var(--accent-success)' }}>
                  {selectedStudent.riskScore}%
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ color: 'var(--text-dark)' }}>Subject</span>
                <span style={{ fontWeight: '600' }}>{selectedStudent.subject || 'Cybersecurity 301'}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ color: 'var(--text-dark)' }}>Typing Speed</span>
                <span style={{ fontWeight: '600' }}>{selectedStudent.typingSpeed} WPM</span>
              </div>
            </div>

            {/* Tab Change History */}
            <div style={{ marginTop: '8px' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-secondary)' }}>
                <FileText size={14} /> Tab Switched History Log
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto' }}>
                {selectedStudent.tabHistory.length === 0 ? (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>No tab switch events logged. Student stayed on portal.</span>
                ) : (
                  selectedStudent.tabHistory.map((log, idx) => (
                    <div key={idx} className="glass-panel" style={{
                      padding: '8px 12px',
                      background: 'rgba(22, 25, 34, 0.4)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.75rem',
                      borderLeft: log.site.toLowerCase().includes('google') || log.site.toLowerCase().includes('portal') ? '3px solid var(--accent-success)' : '3px solid var(--accent-warning)'
                    }}>
                      <div>
                        <div style={{ fontWeight: '600' }}>{log.site}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Time logged: {log.time}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: '600' }}>{log.duration}s</div>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>off-tab</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
            Select an examinee from the list to view auditing profile.
          </div>
        )}

      </div>
    </div>
  );
}
