import React, { useEffect, useState } from 'react';
import { Activity, Radio, AlertTriangle, RefreshCw, Server, Wifi } from 'lucide-react';

export default function NetworkDashboard({ networkStats, addSystemLog }) {
  const [latencyHistory, setLatencyHistory] = useState([50, 48, 52, 49, 53, 51, 47, 54, 50, 48]);
  
  // Track latency spikes and update history graph
  useEffect(() => {
    setLatencyHistory(prev => {
      const nextHistory = [...prev.slice(1), networkStats.ping];
      return nextHistory;
    });
  }, [networkStats.ping]);

  const maxLatency = Math.max(...latencyHistory);
  const minLatency = Math.min(...latencyHistory);
  const isUnstable = networkStats.ping > 150 || networkStats.loss > 2;

  // Render SVG points for latency graph
  const getGraphPoints = () => {
    const width = 500;
    const height = 150;
    const padding = 10;
    const pointCount = latencyHistory.length;
    const xStep = (width - padding * 2) / (pointCount - 1);
    
    // Scale y coordinates: 0ms -> bottom (height-padding), 250ms -> top (padding)
    const points = latencyHistory.map((val, idx) => {
      const x = padding + idx * xStep;
      const yScale = (val / 250) * (height - padding * 2);
      const y = height - padding - yScale;
      return `${x},${y}`;
    }).join(' ');
    
    return points;
  };

  return (
    <div className="network-dashboard animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
      
      {/* LEFT COLUMN: Fast Data Checker Latency Graph & Telemetry */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="flex-between">
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-secondary)', fontWeight: '700', textTransform: 'uppercase' }}>Fast Data Checker</span>
            <h2 style={{ fontSize: '1.25rem', marginTop: '2px' }}>Live Latency & Stream Stability</h2>
          </div>
          <span className={`badge ${isUnstable ? 'badge-danger' : 'badge-success'}`}>
            {isUnstable ? 'Telemetric Spike' : 'Stable'}
          </span>
        </div>

        {/* Latency Fluctuation Chart */}
        <div style={{ background: '#090a0f', border: '1px solid var(--border-glass)', borderRadius: '12px', padding: '16px', position: 'relative' }}>
          <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-dark)', marginBottom: '8px' }}>
            <span>Telemetry Ping History (last 10 updates)</span>
            <span>Scale: 0ms - 250ms</span>
          </div>

          {/* SVG Graph */}
          <div style={{ position: 'relative', height: '160px', width: '100%' }}>
            <svg viewBox="0 0 500 150" width="100%" height="100%" style={{ overflow: 'visible' }}>
              {/* Grid Lines */}
              <line x1="0" y1="140" x2="500" y2="140" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="0" y1="80" x2="500" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="0" y1="20" x2="500" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

              {/* Area Fill */}
              <polyline
                fill="url(#graph-gradient)"
                stroke="none"
                points={`10,140 ${getGraphPoints()} 490,140`}
              />

              {/* Stroke Line */}
              <polyline
                fill="none"
                stroke={isUnstable ? 'var(--accent-danger)' : 'var(--accent-secondary)'}
                strokeWidth="2"
                points={getGraphPoints()}
                style={{ transition: 'stroke 0.4s' }}
              />

              {/* Gradient Definitions */}
              <defs>
                <linearGradient id="graph-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={isUnstable ? 'var(--accent-danger)' : 'var(--accent-secondary)'} stopOpacity="0.2" />
                  <stop offset="100%" stopColor={isUnstable ? 'var(--accent-danger)' : 'var(--accent-secondary)'} stopOpacity="0.0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Graph legend */}
          <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            <span>Min Latency: {minLatency}ms</span>
            <span>Max Latency: {maxLatency}ms</span>
            <span>Buffer Threshold: 180ms</span>
          </div>
        </div>

        {/* Warning notification banner if unstable */}
        {isUnstable && (
          <div className="glass-panel" style={{
            padding: '14px 16px',
            background: 'rgba(255, 51, 102, 0.05)',
            border: '1px solid rgba(255, 51, 102, 0.2)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <AlertTriangle size={20} style={{ color: 'var(--accent-danger)' }} />
            <div style={{ fontSize: '0.8rem' }}>
              <b style={{ color: 'var(--accent-danger)' }}>Caution:</b> Student telemetry streams buffered locally to prevent data loss. Connection to the primary cloud proctor server is experiencing latency anomalies.
            </div>
          </div>
        )}

        {/* Network Metrics Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '16px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Bandwidth Ingest</span>
            <h3 style={{ fontSize: '1.25rem', marginTop: '4px' }}>8.4 MB/s</h3>
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-success)' }}>42 streams compressed</span>
          </div>

          <div className="glass-panel" style={{ padding: '16px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Avg Ping Jitter</span>
            <h3 style={{ fontSize: '1.25rem', marginTop: '4px' }}>4.2 ms</h3>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Normal jitter index</span>
          </div>

          <div className="glass-panel" style={{ padding: '16px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Data Check Mode</span>
            <h3 style={{ fontSize: '1.25rem', marginTop: '4px' }}>Double-Sync</h3>
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-secondary)' }}>Auto recovery operational</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Network Monitoring Node Status */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Node status board */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Server size={18} style={{ color: 'var(--accent-secondary)' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Active Regional Proctors</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(22, 25, 34, 0.4)', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wifi size={14} style={{ color: 'var(--accent-success)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: '500' }}>US-East Node</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-success)', fontWeight: '600' }}>ONLINE (35ms)</span>
            </div>

            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(22, 25, 34, 0.4)', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wifi size={14} style={{ color: 'var(--accent-success)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: '500' }}>EU-Central Node</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-success)', fontWeight: '600' }}>ONLINE (95ms)</span>
            </div>

            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(22, 25, 34, 0.4)', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wifi size={14} style={{ color: isUnstable ? 'var(--accent-danger)' : 'var(--accent-warning)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: '500' }}>AP-South Node</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: isUnstable ? 'var(--accent-danger)' : 'var(--accent-warning)', fontWeight: '600' }}>
                {isUnstable ? 'HIGH LATENCY (240ms)' : 'STABLE (145ms)'}
              </span>
            </div>
          </div>
        </div>

        {/* Server Log Event Tracker */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Connection Logs</h3>
          <div style={{ height: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <div>[22:00:00] Initialized connection to ProctorGaze Central Threat Database.</div>
            <div>[22:00:05] Local client streams syncing. Compression factor: 0.82.</div>
            {isUnstable && (
              <div style={{ color: 'var(--accent-danger)' }}>
                [22:25:34] Telemetry Warning: AP-South node latency exceeds safety thresholds. Data Checker triggered local buffering.
              </div>
            )}
            <div>[22:26:12] Network check: Fast Data Checker confirms integrity of active streams.</div>
            <div>[22:30:15] Global routing: Bandwidth load optimized.</div>
          </div>
        </div>

      </div>

    </div>
  );
}
