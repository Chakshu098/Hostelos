import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Send, Flame } from 'lucide-react';

export const EmergencyResponse: React.FC = () => {
  const { sosAlerts, updateSOSStatus } = useApp();
  const [selectedSosId, setSelectedSosId] = useState<string | null>(sosAlerts[0]?.id || null);
  const [responderName, setResponderName] = useState('');

  const activeAlert = sosAlerts.find(s => s.id === selectedSosId);

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSosId || !responderName) return;
    updateSOSStatus(selectedSosId, 'Responders Dispatched', responderName);
    setResponderName('');
    alert('Security dispatcher routing dispatched to responder teams.');
  };

  const handleResolve = () => {
    if (!selectedSosId) return;
    updateSOSStatus(selectedSosId, 'Resolved');
    alert('SOS status marked Resolved. Incident closed.');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '16px', height: 'calc(100vh - 128px)' }}>
      
      <div className="card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--danger-light)' }}>
          <h2 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--danger-text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Flame size={16} style={{ color: 'var(--danger)' }} /> SOS Alerts Queue
          </h2>
          <span className="badge danger">{sosAlerts.filter(s => s.status !== 'Resolved').length} Active</span>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {sosAlerts.length === 0 ? (
            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '32px', textAlign: 'center' }}>
              No active security SOS broadcasts logged.
            </p>
          ) : (
            sosAlerts.map(s => (
              <div
                key={s.id}
                onClick={() => setSelectedSosId(s.id)}
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  cursor: 'pointer',
                  backgroundColor: selectedSosId === s.id ? 'var(--danger-light)' : 'var(--surface)',
                  borderLeft: '4px solid',
                  borderLeftColor: selectedSosId === s.id ? 'var(--danger)' : 'transparent',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#991B1B' }}>{s.alertType}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.timestamp}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-body)' }}>
                  {s.studentName} • Room {s.roomNumber}
                </div>
                <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', marginTop: '6px', alignItems: 'center' }}>
                  <span className={`badge ${s.status === 'Active' ? 'danger' : s.status === 'Responders Dispatched' ? 'warning' : 'success'}`}>
                    {s.status}
                  </span>
                  {s.responderName && <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Unit: {s.responderName}</span>}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {activeAlert ? (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--surface)' }}>
            <div>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>DISPATCH CONSOLE #{activeAlert.id}</span>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--danger-text)', marginTop: '2px' }}>{activeAlert.alertType}</h3>
            </div>
            {activeAlert.status !== 'Resolved' && (
              <button onClick={handleResolve} className="btn btn-primary" style={{ backgroundColor: '#10B981', color: '#fff' }}>
                Resolve Alert
              </button>
            )}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>HOSTEL ROOM RESIDENCY</div>
                <div style={{ fontSize: '13px', fontWeight: 700, marginTop: '2px' }}>{activeAlert.blockName} • Room {activeAlert.roomNumber}</div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>STUDENT USER PROFILE</div>
                <div style={{ fontSize: '13px', fontWeight: 700, marginTop: '2px' }}>{activeAlert.studentName} ({activeAlert.rollNumber})</div>
              </div>
            </div>

            {activeAlert.status === 'Active' && (
              <form onSubmit={handleDispatch} style={{ border: '1px solid var(--border)', padding: '12px', borderRadius: '6px', backgroundColor: 'var(--background)' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 750, color: 'var(--danger-text)', marginBottom: '8px' }}>Dispatch Emergency Patrol Team</h4>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Enter Guard / Patrol Name..."
                    value={responderName}
                    onChange={e => setResponderName(e.target.value)}
                    className="form-control"
                    style={{ flex: 1 }}
                    required
                  />
                  <button type="submit" className="btn btn-danger" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                    <Send size={12} /> Dispatch
                  </button>
                </div>
              </form>
            )}

            <div>
              <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px' }}>Incident Timeline Log</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderLeft: '2px solid var(--border)', paddingLeft: '12px', marginLeft: '6px' }}>
                {activeAlert.timeline.map((item, idx) => (
                  <div key={idx} style={{ position: 'relative' }}>
                    <div style={{
                      position: 'absolute',
                      left: '-18px',
                      top: '2px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: idx === activeAlert.timeline.length - 1 ? 'var(--danger)' : 'var(--text-muted)',
                      border: '2px solid var(--surface)'
                    }} />
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-title)' }}>{item.title}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Timestamp: {item.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          Select an active emergency event from the safety queue to dispatch responders.
        </div>
      )}
    </div>
  );
};
