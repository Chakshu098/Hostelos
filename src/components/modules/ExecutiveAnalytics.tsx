import React from 'react';

export const ExecutiveAnalytics: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      <div style={{ display: 'grid', gridTemplateColumns: '4fr 8fr', gap: '16px' }}>
        
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>University Health Score</span>
          
          <div style={{ position: 'relative', width: '130px', height: '130px', marginTop: '12px' }}>
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="8" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--primary)" strokeWidth="8" strokeDasharray="230 250" strokeLinecap="round" transform="rotate(-90 50 50)" />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '28px', fontWeight: 950, color: 'var(--text-title)' }}>92</span>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>OPTIMAL HEALTH</span>
            </div>
          </div>
        </div>

        <div className="card-grid grid-cols-3" style={{ marginBottom: 0 }}>
          <div className="card">
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>OPERATIONAL EFFICIENCY</span>
            <div className="card-value" style={{ margin: '8px 0', color: 'var(--primary)' }}>94.6%</div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Avg issue resolution SLA: 1.8 hrs</p>
          </div>

          <div className="card">
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>STUDENT SATISFACTION</span>
            <div className="card-value" style={{ margin: '8px 0', color: '#10B981' }}>4.5 / 5</div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Dining & room allocation rating</p>
          </div>

          <div className="card">
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>SECURITY AUDIT</span>
            <div className="card-value" style={{ margin: '8px 0', color: 'var(--primary)' }}>A+ Rating</div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>98.6% curfew compliance logged</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '8fr 4fr', gap: '16px' }}>
        
        <div className="card">
          <h3 style={{ fontSize: '14px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '12px' }}>Operational Benchmarking Reports</h3>
          
          <table className="data-table">
            <thead>
              <tr>
                <th>Category Metrics</th>
                <th>Current Status</th>
                <th>Institutional Benchmark</th>
                <th>Target Deviation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>Room Occupancy Rates</td>
                <td>96.8%</td>
                <td>95.0%</td>
                <td style={{ color: '#10B981', fontWeight: 700 }}>+1.8% (Exceeds)</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Helpdesk SLA resolution</td>
                <td>1.8 hours</td>
                <td>4.0 hours</td>
                <td style={{ color: '#10B981', fontWeight: 700 }}>-2.2 hours (Favorable)</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Utility AC carbon footprint</td>
                <td>Spiking (curfew hours)</td>
                <td>Standard grid baseline</td>
                <td style={{ color: 'var(--danger)', fontWeight: 700 }}>+8.4% (Overloading)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>AI Model Confidence</h3>
          
          <div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
              <span>Roommate compatibility scoring</span>
              <span style={{ fontWeight: 700 }}>92% Confidence</span>
            </div>
            <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '92%', height: '100%', backgroundColor: 'var(--primary)' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
              <span>Curfew risk prediction</span>
              <span style={{ fontWeight: 700 }}>86% Confidence</span>
            </div>
            <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '86%', height: '100%', backgroundColor: 'var(--accent)' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
              <span>Mess dining wastage forecast</span>
              <span style={{ fontWeight: 700 }}>94% Confidence</span>
            </div>
            <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '94%', height: '100%', backgroundColor: '#10B981' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
