import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert } from 'lucide-react';

export const WardenCommand: React.FC = () => {
  const { leaves, students, updateWardenApproval } = useApp();
  const [activeTab, setActiveTab] = useState<'leaves' | 'directory'>('leaves');

  const pendingLeaves = leaves.filter(l => l.status === 'Pending Warden');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '8fr 4fr', gap: '16px' }}>
      
      <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
        <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 700 }}>Warden Task Queue</h2>
          
          <div className="segmented-control">
            <button onClick={() => setActiveTab('leaves')} className={`segment-item ${activeTab === 'leaves' ? 'active' : ''}`}>Leaves Outings</button>
            <button onClick={() => setActiveTab('directory')} className={`segment-item ${activeTab === 'directory' ? 'active' : ''}`}>Directory</button>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          {activeTab === 'leaves' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {pendingLeaves.map(l => (
                <div key={l.id} style={{ border: '1px solid var(--border)', borderRadius: '6px', padding: '12px', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, fontSize: '13.5px' }}>{l.studentName}</span>
                      <span className="badge success">Parent Signed</span>
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--text-body)', marginTop: '4px' }}>Destination: {l.destination}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Purpose: {l.purpose}</p>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => { updateWardenApproval(l.id, 'Approved'); alert('Leave request approved.'); }} className="btn btn-primary" style={{ padding: '6px 10px', fontSize: '11px' }}>
                      Approve
                    </button>
                    <button onClick={() => { updateWardenApproval(l.id, 'Denied'); alert('Leave request denied.'); }} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '11px', color: 'var(--danger-text)' }}>
                      Deny
                    </button>
                  </div>
                </div>
              ))}
              {pendingLeaves.length === 0 && (
                <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '24px', textAlign: 'center' }}>
                  No student leave requests require Warden approval.
                </p>
              )}
            </div>
          )}

          {activeTab === 'directory' && (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Room</th>
                  <th>Location status</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                    <td>{s.block} • Room {s.roomNumber}</td>
                    <td>
                      <span className={`badge ${s.status === 'In Hostel' ? 'success' : 'warning'}`}>
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="card">
          <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '8px', marginBottom: '12px' }}>Operational stats</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12.5px' }}>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
              <span>Total Block occupancy</span>
              <span style={{ fontWeight: 700 }}>274 / 300 Beds</span>
            </div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
              <span>Out on approved outing</span>
              <span style={{ fontWeight: 700, color: 'var(--warning-text)' }}>18 Students</span>
            </div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
              <span>curfew violations logged</span>
              <span style={{ fontWeight: 700, color: 'var(--danger-text)' }}>2 Alerts</span>
            </div>
          </div>
        </div>

        <div className="card" style={{ borderLeft: '3px solid var(--warning)', backgroundColor: 'var(--warning-light)' }}>
          <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--warning-text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldAlert size={14} /> Curfew Warnings
          </h4>
          <p style={{ fontSize: '11.5px', color: 'var(--text-body)', marginTop: '4px', lineHeight: 1.4 }}>
            Student outing logs suggest 3 students from Block C are likely to return late tonight based on travel times.
          </p>
        </div>
      </div>
    </div>
  );
};
