import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert } from 'lucide-react';

export const VisitorSecurity: React.FC = () => {
  const { visitors, checkOutVisitor, preRegisterVisitor, checkInVisitor, students } = useApp();
  const [activeSegment, setActiveSegment] = useState<'inside' | 'OCR'>('inside');

  const [visitorName, setVisitorName] = useState('');
  const [hostRoom, setHostRoom] = useState('');

  const activeVisitorsList = visitors.filter(v => v.status === 'Checked-In' || v.status === 'Overdue');

  const getRiskColor = (status: string) => {
    if (status === 'Overdue') return 'badge danger';
    return 'badge success';
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '16px' }}>
      
      <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '420px' }}>
        <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 700 }}>Security Desk Check-In</h2>
          
          <div className="segmented-control">
            <button onClick={() => setActiveSegment('inside')} className={`segment-item ${activeSegment === 'inside' ? 'active' : ''}`}>Active List</button>
            <button onClick={() => setActiveSegment('OCR')} className={`segment-item ${activeSegment === 'OCR' ? 'active' : ''}`}>Scan ID Card</button>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          {activeSegment === 'inside' && (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Visitor details</th>
                  <th>Host room</th>
                  <th>Threat score</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeVisitorsList.map(v => (
                  <tr key={v.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{v.visitorName}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>ID: {v.idNumber}</div>
                    </td>
                    <td>
                      <div>Room {v.hostRoom}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Host: {v.hostName}</div>
                    </td>
                    <td>
                      <span className={getRiskColor(v.status)}>
                        {v.status === 'Overdue' ? 'High Risk' : 'Secure'}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => { checkOutVisitor(v.id); alert('Visitor checked out.'); }}
                        className="btn btn-secondary"
                        style={{ padding: '4px 8px', fontSize: '11px' }}
                      >
                        Checkout
                      </button>
                    </td>
                  </tr>
                ))}
                {activeVisitorsList.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic', padding: '24px' }}>
                      No active guests checked-in on campus.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {activeSegment === 'OCR' && (
            <form onSubmit={e => {
              e.preventDefault();
              const host = students.find(s => s.roomNumber === hostRoom) || students[0];
              const nextId = `v${visitors.length + 1}`;
              preRegisterVisitor(visitorName, 'Guest', 'SCAN-' + Math.floor(100000 + Math.random() * 900000), host.id, 'Campus Visit');
              checkInVisitor(nextId);
              setVisitorName('');
              setHostRoom('');
              setActiveSegment('inside');
              alert(`OCR scan success. Visitor ${visitorName} checked-in to room ${host.roomNumber} successfully.`);
            }} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
              <div className="form-group">
                <label>Visitor Full Name</label>
                <input type="text" value={visitorName} onChange={e => setVisitorName(e.target.value)} placeholder="e.g. Ramesh Kumar" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Host Room Number</label>
                <input type="text" value={hostRoom} onChange={e => setHostRoom(e.target.value)} placeholder="e.g. 202" className="form-control" required />
              </div>

              <div style={{ border: '1px solid var(--border)', borderRadius: '6px', overflow: 'hidden', marginBottom: '8px', background: 'var(--surface)' }}>
                <img src="/security_desk.png" alt="Security Scan Console" style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
              </div>
              <div style={{ border: '2px dashed var(--border)', padding: '16px', borderRadius: '6px', textAlign: 'center', background: 'var(--surface)' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Place ID Card on Scanner glass</span>
                <p style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginTop: '4px' }}>Webcam verification check will start dynamically.</p>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>
                Verify Gov ID & Face Scan
              </button>
            </form>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="card">
          <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '8px', marginBottom: '12px' }}>Visitor Tracking Map</h3>
          
          <div className="timeline-feed">
            <div className="timeline-item">
              <div className="timeline-dot active" />
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>14:02 PM</div>
              <div style={{ fontWeight: 600 }}>Ramesh Kumar checked-in at North Gate Security Desk</div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-dot active" />
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>14:15 PM</div>
              <div style={{ fontWeight: 600 }}>ID scan verified by host student Aarav Sharma</div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>17:00 PM (Projected)</div>
              <div style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Expected exit curfew limit clearance</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ borderLeft: '3px solid var(--danger)', backgroundColor: 'var(--danger-light)' }}>
          <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--danger-text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldAlert size={14} /> Security Alert Checklist
          </h4>
          <p style={{ fontSize: '11.5px', color: 'var(--text-body)', marginTop: '4px', lineHeight: 1.4 }}>
            All guest entries must checkout by 20:00 PM curfew bounds. Overdue exits are reported automatically to wardens portal.
          </p>
        </div>
      </div>
    </div>
  );
};
