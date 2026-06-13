import React, { useState } from 'react';
import { useApp, type Room } from '../../context/AppContext';
import { AlertTriangle, Zap, Activity, Clock } from 'lucide-react';

export const CommandCenter: React.FC = () => {
  const { rooms, students, visitors, complaints, sosAlerts, deallocateRoom } = useApp();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(rooms[0]);

  const activeSOS = sosAlerts.filter(s => s.status !== 'Resolved');
  const checkedInVisitors = visitors.filter(v => v.status === 'Checked-In' || v.status === 'Overdue');
  const totalBeds = rooms.reduce((acc, r) => acc + r.capacity, 0);
  const occupiedBeds = rooms.reduce((acc, r) => acc + r.occupantIds.length, 0);
  const occupancyPercentage = ((occupiedBeds / totalBeds) * 100).toFixed(1);

  const latestActivities = [
    { type: 'sos', text: activeSOS.length > 0 ? `SOS: ${activeSOS[0].studentName} in Room ${activeSOS[0].roomNumber}` : 'Safety: All clear across muster stations.', time: 'Just Now', active: activeSOS.length > 0 },
    { type: 'visitor', text: checkedInVisitors.length > 0 ? `Visitor: ${checkedInVisitors[0].visitorName} checks in to Room ${checkedInVisitors[0].hostRoom}` : 'Visitor log clear.', time: '4 mins ago' },
    { type: 'complaint', text: complaints.length > 0 ? `Complaint: ${complaints[0].title} in Room ${complaints[0].roomNumber}` : 'Complaints log clear.', time: '12 mins ago' },
    { type: 'leave', text: 'Leave: Tanya Sen checked out for weekend outing.', time: '45 mins ago' }
  ];

  const getRoomClass = (room: Room) => {
    const hasSOS = sosAlerts.some(s => s.roomNumber === room.roomNumber && s.status !== 'Resolved');
    if (hasSOS) return 'room-cell incident';
    const hasVisitor = visitors.some(v => v.hostRoom === room.roomNumber && (v.status === 'Checked-In' || v.status === 'Overdue'));
    if (hasVisitor) return 'room-cell visitor';
    if (room.occupantIds.length === room.capacity) return 'room-cell occupied';
    return 'room-cell available';
  };

  return (
    <div className="command-grid-3">
      <div className="card twin-container" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '12px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Command Twin</span>
          <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Interactive Campus Layout</h3>
        </div>

        <div className="block-map">
          {rooms.map(room => (
            <div
              key={room.id}
              onClick={() => setSelectedRoom(room)}
              className={getRoomClass(room)}
              style={{
                boxShadow: selectedRoom?.id === room.id ? '0 0 0 2px var(--primary)' : 'none'
              }}
            >
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 800, fontSize: '12.5px' }}>R-{room.roomNumber}</span>
                <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-muted)' }}>{room.type[0]}S</span>
              </div>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  {room.occupantIds.length}/{room.capacity} Beds
                </span>
                <span style={{ fontSize: '9px', fontWeight: 600 }} className={`badge ${room.maintenanceStatus === 'Clean' ? 'success' : 'warning'}`}>
                  {room.maintenanceStatus[0]}
                </span>
              </div>
            </div>
          ))}
        </div>

        {selectedRoom && (
          <div style={{ marginTop: '16px', borderTop: '1px solid var(--border)', paddingTop: '12px', fontSize: '12px' }}>
            <div style={{ borderRadius: '4px', overflow: 'hidden', marginBottom: '8px', border: '1px solid var(--border)' }}>
              <img src="/campus_housing.png" alt="Room Unit Preview" style={{ width: '100%', height: '80px', objectFit: 'cover' }} />
            </div>
            <h4 style={{ fontWeight: 700, marginBottom: '8px', color: 'var(--primary)' }}>Room Unit R-{selectedRoom.roomNumber} Inspector</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>POWER LOAD</span>
                <div style={{ fontWeight: 700 }}>{selectedRoom.powerConsumption} KWh</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>CLEAN STATUS</span>
                <div style={{ fontWeight: 700 }}>{selectedRoom.maintenanceStatus}</div>
              </div>
            </div>
            
            <div style={{ borderTop: '1px dashed var(--border)', paddingTop: '8px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '10px', display: 'block', marginBottom: '4px' }}>CURRENT OCCUPANTS</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {selectedRoom.occupantIds.map(oid => {
                  const s = students.find(std => std.id === oid);
                  return s ? (
                    <div key={oid} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface)', padding: '4px 8px', borderRadius: '4px' }}>
                      <span>{s.name} ({s.rollNumber})</span>
                      <button onClick={() => deallocateRoom(oid)} style={{ background: 'none', border: 'none', color: 'var(--danger)', fontSize: '10px', cursor: 'pointer' }}>Evict</button>
                    </div>
                  ) : null;
                })}
                {selectedRoom.occupantIds.length === 0 && <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>No occupants assigned.</span>}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <div className="card" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Activity color="var(--primary)" size={20} />
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>OCCUPANCY INDEX</div>
              <div style={{ fontSize: '16px', fontWeight: 800 }}>{occupancyPercentage}%</div>
            </div>
          </div>
          
          <div className="card" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Zap color="var(--warning)" size={20} />
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>TOTAL GRID LOAD</div>
              <div style={{ fontSize: '16px', fontWeight: 800 }}>{rooms.reduce((s, r) => s + r.powerConsumption, 0)} KWh</div>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <AlertTriangle color="var(--danger)" size={20} />
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>ACTIVE INCIDENTS</div>
              <div style={{ fontSize: '16px', fontWeight: 800 }}>{complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length} Issues</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '13.5px', fontWeight: 700 }}>Term 1 Operations Metrics Projections</h3>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Updated live 16:57 PM</span>
          </div>

          <div style={{ flex: 1, position: 'relative' }}>
            <svg viewBox="0 0 500 200" style={{ width: '100%', height: '100%', minHeight: '220px' }}>
              <defs>
                <linearGradient id="opGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15"/>
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <line x1="40" y1="30" x2="480" y2="30" stroke="var(--border)" strokeWidth="1"/>
              <line x1="40" y1="80" x2="480" y2="80" stroke="var(--border)" strokeWidth="1"/>
              <line x1="40" y1="130" x2="480" y2="130" stroke="var(--border)" strokeWidth="1"/>
              <line x1="40" y1="170" x2="480" y2="170" stroke="var(--border)" strokeWidth="1.5"/>

              <path d="M 40 170 L 40 120 L 100 110 L 180 90 L 260 82 L 340 95 L 420 50 L 480 40 L 480 170 Z" fill="url(#opGrad)"/>

              <path d="M 40 120 L 100 110 L 180 90 L 260 82 L 340 95 L 420 50 L 480 40" fill="none" stroke="#2563EB" strokeWidth="3.5"/>
              <path d="M 40 150 L 100 135 L 180 110 L 260 100 L 340 120 L 420 80 L 480 60" fill="none" stroke="#10B981" strokeWidth="2.5" strokeDasharray="3 3"/>

              <text x="35" y="175" textAnchor="end" fontSize="9" fill="var(--text-muted)">0%</text>
              <text x="35" y="135" textAnchor="end" fontSize="9" fill="var(--text-muted)">50%</text>
              <text x="35" y="85" textAnchor="end" fontSize="9" fill="var(--text-muted)">80%</text>
              <text x="35" y="35" textAnchor="end" fontSize="9" fill="var(--text-muted)">100%</text>

              <text x="40" y="188" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Mon</text>
              <text x="180" y="188" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Wed</text>
              <text x="340" y="188" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Fri</text>
              <text x="480" y="188" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Sun (Est)</text>
            </svg>
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', fontSize: '10.5px', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', backgroundColor: '#2563EB', borderRadius: '50%' }} /> Occupancy Log</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', backgroundColor: '#10B981', borderRadius: '50%' }} /> Mess Consumption</span>
          </div>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '16px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Activity Logs</span>
          <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Live Operations Stream</h3>
        </div>

        <div className="timeline-feed" style={{ flex: 1, overflowY: 'auto' }}>
          {latestActivities.map((act, idx) => (
            <div key={idx} className="timeline-item">
              <div className={`timeline-dot ${act.active ? 'danger' : 'active'}`} />
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '2px' }}>
                <span style={{ textTransform: 'uppercase', fontWeight: 700 }}>{act.type} event</span>
                <span>{act.time}</span>
              </div>
              <p style={{ fontSize: '12.5px', fontWeight: 600, color: act.active ? 'var(--danger-text)' : 'var(--text-title)' }}>{act.text}</p>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '16px',
          border: '1px solid var(--border)',
          borderRadius: '6px',
          padding: '12px',
          backgroundColor: 'var(--accent-light)',
          borderLeft: '4px solid var(--accent)'
        }}>
          <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={14} /> AI Curfew Forecast
          </h4>
          <p style={{ fontSize: '11.5px', color: 'var(--text-body)', marginTop: '4px', lineHeight: 1.4 }}>
            System predicts 3 students from Block C are likely to violate curfew rules tonight due to travel times check.
          </p>
        </div>
      </div>
    </div>
  );
};
