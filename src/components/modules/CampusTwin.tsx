import React, { useState } from 'react';
import { useApp, type Room } from '../../context/AppContext';

export const CampusTwin: React.FC = () => {
  const { rooms, students } = useApp();
  const [selectedBlock, setSelectedBlock] = useState('Block C (Women)');
  const [selectedFloor, setSelectedFloor] = useState(2);
  const [inspectRoom, setInspectRoom] = useState<Room | null>(rooms[0]);

  const blockOptions = Array.from(new Set(rooms.map(r => r.blockName)));
  const filteredRooms = rooms.filter(r => r.blockName === selectedBlock && r.floor === selectedFloor);

  const getStatusBadge = (status: Room['maintenanceStatus']) => {
    switch (status) {
      case 'Clean': return <span className="badge success">Clean</span>;
      case 'Pending Clean': return <span className="badge warning">Pending Clean</span>;
      case 'Repairing': return <span className="badge primary">Repairing</span>;
      case 'Critical Issue': return <span className="badge danger">Critical Issue</span>;
      default: return null;
    }
  };

  const getRoomCompatibilityScore = (room: Room) => {
    if (room.occupantIds.length <= 1) return 96;
    if (room.roomNumber === '202') return 88;
    return 74;
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '3fr 9fr', gap: '16px' }}>
      
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: 'fit-content' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>Hierarchy Navigator</h3>
        
        <div>
          <label style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)' }}>CAMPUS BLOCK</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
            {blockOptions.map(b => (
              <button
                key={b}
                onClick={() => { setSelectedBlock(b); setSelectedFloor(b.includes('Block A') ? 1 : 2); }}
                style={{
                  textAlign: 'left',
                  padding: '6px 10px',
                  borderRadius: '4px',
                  border: '1px solid',
                  borderColor: selectedBlock === b ? 'var(--primary)' : 'transparent',
                  backgroundColor: selectedBlock === b ? 'var(--accent-light)' : 'transparent',
                  color: selectedBlock === b ? 'var(--primary)' : 'var(--text-body)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)' }}>FLOOR LEVEL</label>
          <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
            {[1, 2, 3].map(fl => (
              <button
                key={fl}
                onClick={() => setSelectedFloor(fl)}
                style={{
                  flex: 1,
                  padding: '6px 0',
                  borderRadius: '4px',
                  border: '1px solid',
                  borderColor: selectedFloor === fl ? 'var(--primary)' : 'var(--border)',
                  backgroundColor: selectedFloor === fl ? 'var(--accent-light)' : 'var(--surface)',
                  color: selectedFloor === fl ? 'var(--primary)' : 'var(--text-body)',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                L-{fl}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="card" style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Visual Workspace</span>
              <h2 style={{ fontSize: '16px', fontWeight: 700 }}>{selectedBlock} • Floor Level {selectedFloor}</h2>
            </div>
            <span className="badge primary">{filteredRooms.length} Units Active</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
            {filteredRooms.map(room => (
              <div
                key={room.id}
                onClick={() => setInspectRoom(room)}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  padding: '12px',
                  backgroundColor: 'var(--surface)',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                  borderColor: inspectRoom?.id === room.id ? 'var(--primary)' : 'var(--border)'
                }}
              >
                <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-title)' }}>R-{room.roomNumber}</span>
                  {getStatusBadge(room.maintenanceStatus)}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '10px', fontSize: '12px', color: 'var(--text-body)' }}>
                  <div>Beds: {room.occupantIds.length} / {room.capacity} allocated</div>
                  
                  <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                    {room.occupantIds.map(oid => {
                      const s = students.find(std => std.id === oid);
                      return s ? (
                        <span key={oid} className="badge neutral" style={{ textTransform: 'none', fontSize: '10.5px' }}>{s.name.split(' ')[0]}</span>
                      ) : null;
                    })}
                  </div>
                </div>

                <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
                  <span>Meter: {room.powerConsumption} KWh</span>
                  <span style={{ fontWeight: 700, color: 'var(--primary)' }}>AI Match: {getRoomCompatibilityScore(room)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {inspectRoom && (
          <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '12px' }}>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '14px' }}>Room Unit R-{inspectRoom.roomNumber} Analysis</h4>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{inspectRoom.blockName} • Floor {inspectRoom.floor}</span>
              </div>
              <span className="badge success">Operating Normal</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', fontSize: '12px' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '10px', textTransform: 'uppercase' }}>AC Power usage</span>
                <div style={{ fontWeight: 800, fontSize: '15px', marginTop: '2px' }}>{inspectRoom.powerConsumption} KWh</div>
              </div>

              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '10px', textTransform: 'uppercase' }}>WIFI latency ping</span>
                <div style={{ fontWeight: 800, fontSize: '15px', marginTop: '2px', color: '#10B981' }}>12ms (Optimal)</div>
              </div>

              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '10px', textTransform: 'uppercase' }}>Room compatibility</span>
                <div style={{ fontWeight: 800, fontSize: '15px', marginTop: '2px', color: 'var(--primary)' }}>{getRoomCompatibilityScore(inspectRoom)}% Match</div>
              </div>

              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '10px', textTransform: 'uppercase' }}>Incident risk rate</span>
                <div style={{ fontWeight: 800, fontSize: '15px', marginTop: '2px', color: '#10B981' }}>Low (11%)</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
