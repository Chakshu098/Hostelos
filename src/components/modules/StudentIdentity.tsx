import React from 'react';
import { useApp } from '../../context/AppContext';
import { QrCode } from 'lucide-react';

export const StudentIdentity: React.FC = () => {
  const { students, billing, leaves, payInvoice } = useApp();

  const student = students.find(s => s.id === 's1') || students[0];
  const studentBilling = billing.filter(b => b.rollNumber === student.rollNumber);
  const studentLeaves = leaves.filter(l => l.studentId === student.id);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '16px' }}>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        <div className="card" style={{
          background: 'linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)',
          color: '#FFFFFF',
          padding: '24px',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.05em' }}>HOSTELOS DIGITAL IDENTITY</span>
            <span style={{
              backgroundColor: '#10B981',
              color: '#fff',
              fontSize: '9px',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '999px',
              border: '1px solid #A7F3D0'
            }}>FACE VERIFIED</span>
          </div>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
            <img 
              src="/student_avatar.png" 
              alt={student.name} 
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                border: '2px solid #FFFFFF',
                objectFit: 'cover'
              }} 
            />
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#fff' }}>{student.name}</h2>
              <p style={{ fontSize: '12px', color: '#93C5FD' }}>{student.rollNumber} • {student.department}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '16px', fontSize: '12px' }}>
            <div>
              <span style={{ color: '#93C5FD', fontSize: '9px', textTransform: 'uppercase' }}>BLOCK UNIT</span>
              <div style={{ fontWeight: 700 }}>{student.block}</div>
            </div>
            <div>
              <span style={{ color: '#93C5FD', fontSize: '9px', textTransform: 'uppercase' }}>ROOM / BED</span>
              <div style={{ fontWeight: 700 }}>Room {student.roomNumber} ({student.bedDesignation})</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase' }}>QR Digital Access Token</h4>
          <div style={{ border: '1px solid var(--border)', padding: '12px', borderRadius: '6px', margin: '12px 0', backgroundColor: 'var(--background)' }}>
            <QrCode size={120} color="var(--primary)" />
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Token automatically rotates every 30 seconds to block entry screenshots.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>COMPLIANCE SCORE</span>
            <div className="card-value" style={{ margin: '8px 0', color: '#10B981' }}>98 / 100</div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>No late curfew bookings this term.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>CAMPUS ACTIVITY RATING</span>
            <div className="card-value" style={{ margin: '8px 0', color: 'var(--primary)' }}>Optimal</div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Standard laboratory timings check.</p>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '13.5px', fontWeight: 700, marginBottom: '12px' }}>Leave Outing Approvals</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {studentLeaves.map(l => (
              <div key={l.id} style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{l.destination}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    Out: {new Date(l.departureDate).toLocaleDateString()} | In: {new Date(l.returnDate).toLocaleDateString()}
                  </div>
                </div>
                <span className={`badge ${l.status === 'Approved' ? 'success' : 'warning'}`}>{l.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '13.5px', fontWeight: 700, marginBottom: '12px' }}>Pending Ledger Accounts</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {studentBilling.filter(b => b.status === 'Unpaid').map(bill => (
              <div key={bill.id} style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{bill.description}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Due by {bill.dueDate}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800 }}>${bill.amount.toFixed(2)}</span>
                  <button onClick={() => { payInvoice(bill.id); alert('Payment completed successfully.'); }} className="btn btn-primary" style={{ padding: '4px 8px', fontSize: '10px' }}>Pay</button>
                </div>
              </div>
            ))}
            {studentBilling.filter(b => b.status === 'Unpaid').length === 0 && (
              <p style={{ fontSize: '12.5px', color: '#10B981', fontWeight: 600 }}>All semester dues are paid.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
