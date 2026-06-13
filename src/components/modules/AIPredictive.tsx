import React from 'react';

export const AIPredictive: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      <div style={{ display: 'grid', gridTemplateColumns: '4fr 8fr', gap: '16px' }}>
        
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Campus Risk Index</span>
          
          <div style={{ position: 'relative', width: '120px', height: '120px', marginTop: '12px' }}>
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="8" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--danger)" strokeWidth="8" strokeDasharray="180 250" strokeLinecap="round" transform="rotate(-90 50 50)" />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '24px', fontWeight: 950, color: 'var(--text-title)' }}>42</span>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>MODERATE RISK</span>
            </div>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>Based on curfew delays, active SOS, and plumbing warnings.</p>
        </div>

        <div className="card-grid grid-cols-3" style={{ marginBottom: 0 }}>
          <div className="card">
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>OCCUPANCY FORECAST</span>
            <div className="card-value" style={{ margin: '8px 0' }}>+8.4%</div>
            <div style={{ fontSize: '11px', color: 'var(--success-text)', backgroundColor: 'var(--success-light)', padding: '2px 6px', borderRadius: '4px', width: 'fit-content' }}>
              High Confidence (94%)
            </div>
          </div>

          <div className="card">
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>COMPLAINTS EXPECTED</span>
            <div className="card-value" style={{ margin: '8px 0' }}>14 / week</div>
            <div style={{ fontSize: '11px', color: 'var(--warning-text)', backgroundColor: 'var(--warning-light)', padding: '2px 6px', borderRadius: '4px', width: 'fit-content' }}>
              Anomaly Signature detected
            </div>
          </div>

          <div className="card">
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>UTILITIES OVERLOAD</span>
            <div className="card-value" style={{ margin: '8px 0' }}>+12% spike</div>
            <div style={{ fontSize: '11px', color: 'var(--danger-text)', backgroundColor: 'var(--danger-light)', padding: '2px 6px', borderRadius: '4px', width: 'fit-content' }}>
              Curfew peak air cooling
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '8fr 4fr', gap: '16px' }}>
        
        <div className="card">
          <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '16px' }}>AI Multi-Parameter Forecast (Energy vs Complaints)</h3>
          
          <svg viewBox="0 0 600 200" style={{ width: '100%', height: '200px' }}>
            <defs>
              <linearGradient id="areaG1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.2"/>
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <line x1="40" y1="30" x2="560" y2="30" stroke="var(--border)" strokeWidth="1"/>
            <line x1="40" y1="80" x2="560" y2="80" stroke="var(--border)" strokeWidth="1"/>
            <line x1="40" y1="130" x2="560" y2="130" stroke="var(--border)" strokeWidth="1"/>
            <line x1="40" y1="170" x2="560" y2="170" stroke="var(--border)" strokeWidth="1.5"/>

            <path d="M 40 120 L 120 100 L 200 85 L 280 80 L 360 82 L 440 90 L 520 85 L 560 75 L 560 120 L 520 135 L 440 140 L 360 125 L 280 115 L 200 110 L 120 120 L 40 140 Z" fill="url(#areaG1)"/>

            <path d="M 40 130 L 120 110 L 200 97 L 280 90 L 360 105 L 440 115 L 520 100 L 560 95" fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeDasharray="4 4"/>
            <path d="M 40 150 L 120 140 L 200 125 L 280 110 L 360 130 L 440 145 L 520 120 L 560 115" fill="none" stroke="#EF4444" strokeWidth="2.5"/>

            <text x="35" y="175" textAnchor="end" fontSize="9" fill="var(--text-muted)">Low</text>
            <text x="35" y="130" textAnchor="end" fontSize="9" fill="var(--text-muted)">Avg</text>
            <text x="35" y="80" textAnchor="end" fontSize="9" fill="var(--text-muted)">High</text>

            <text x="40" y="188" fontSize="9" fill="var(--text-muted)">Jul 26</text>
            <text x="180" y="188" fontSize="9" fill="var(--text-muted)">Oct 26</text>
            <text x="320" y="188" fontSize="9" fill="var(--text-muted)">Jan 27</text>
            <text x="480" y="188" fontSize="9" fill="var(--text-muted)">Apr 27</text>
          </svg>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', fontSize: '10.5px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', backgroundColor: '#0EA5E9', borderRadius: '50%' }} /> Energy Load projection</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', backgroundColor: '#EF4444', borderRadius: '50%' }} /> Incidents log trends</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '10px' }}>Suggested Operations</h3>

          <div style={{ border: '1px solid rgba(56, 189, 248, 0.3)', background: 'var(--accent-light)', borderRadius: '6px', padding: '12px' }}>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, color: 'var(--accent)' }}>Pipeline Failure Risk</span>
              <span className="badge danger">87% RISK</span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-body)', marginTop: '6px', lineHeight: 1.4 }}>
              Water flow signatures indicate leakage in Block A Floor 2 plumbing. Inspect valves within 48 hours to prevent ceiling damage.
            </p>
          </div>

          <div style={{ border: '1px solid rgba(16, 185, 129, 0.3)', background: 'var(--success-light)', borderRadius: '6px', padding: '12px' }}>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, color: 'var(--success-text)' }}>Curfew Anomaly</span>
              <span className="badge warning">82% probability</span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-body)', marginTop: '6px', lineHeight: 1.4 }}>
              Block C residents out on leave exhibit late return patterns. Alert hosts to verify arrival timings before lock bounds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
