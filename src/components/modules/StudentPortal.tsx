import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Home, CreditCard, Clock, MessageSquare, Plus } from 'lucide-react';

export const StudentPortal: React.FC = () => {
  const { students, rooms, leaves, complaints, billing, submitComplaint, submitLeaveRequest, payInvoice, triggerSOS } = useApp();
  
  
  const student = students.find(s => s.id === 's1') || students[0];
  const roommateId = rooms.find(r => r.roomNumber === student.roomNumber && r.blockName === student.block)?.occupantIds.find(id => id !== student.id);
  const roommate = students.find(s => s.id === roommateId);

  const studentBilling = billing.filter(b => b.rollNumber === student.rollNumber);
  const studentComplaints = complaints.filter(c => c.rollNumber === student.rollNumber);
  const studentLeaves = leaves.filter(l => l.studentId === student.id);

  
  const [dest, setDest] = useState('');
  const [purpose, setPurpose] = useState('');
  const [depDate, setDepDate] = useState('');
  const [retDate, setRetDate] = useState('');
  const [showLeaveForm, setShowLeaveForm] = useState(false);

  
  const [compTitle, setCompTitle] = useState('');
  const [compCategory, setCompCategory] = useState<'Plumbing' | 'Electrical' | 'Facilities' | 'IT Network' | 'Pest Control'>('Plumbing');
  const [compPriority, setCompPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [compDesc, setCompDesc] = useState('');
  const [showCompForm, setShowCompForm] = useState(false);

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dest || !purpose || !depDate || !retDate) return;
    submitLeaveRequest(student.id, dest, purpose, depDate, retDate);
    setDest('');
    setPurpose('');
    setDepDate('');
    setRetDate('');
    setShowLeaveForm(false);
    alert('Leave request logged successfully. Sent for parent review approval.');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compTitle || !compDesc) return;
    submitComplaint(compTitle, compCategory, compPriority, compDesc, student.id);
    setCompTitle('');
    setCompDesc('');
    setShowCompForm(false);
    alert('Issue reported. AI classifier is processing ticket categories.');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '24px' }}>
      
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="card" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <img 
            src="/student_avatar.png" 
            alt={student.name} 
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              border: '2px solid var(--border)',
              objectFit: 'cover'
            }} 
          />
          <div>
            <span className="badge success">{student.status}</span>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px' }}>{student.name}</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Roll Number: {student.rollNumber} • {student.department}</p>
          </div>
        </div>

        
        <div className="card">
          <h3 style={{ fontSize: '15px', fontWeight: 600, borderBottom: '1px solid var(--border)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Home size={18} style={{ color: 'var(--primary)' }} /> Room Residency
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>CAMPUS LOCATION</div>
              <div style={{ fontSize: '14px', fontWeight: 700, marginTop: '4px' }}>{student.block}</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>ROOM & BED</div>
              <div style={{ fontSize: '14px', fontWeight: 700, marginTop: '4px' }}>Room {student.roomNumber} (Bed {student.bedDesignation})</div>
            </div>
          </div>

          {roommate && (
            <div style={{ marginTop: '20px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '8px' }}>ROOMMATE DETAILS</div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div className="user-avatar" style={{ width: '28px', height: '28px', fontSize: '11px', backgroundColor: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{roommate.name[0]}</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{roommate.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{roommate.lifestylePrefs.sleep}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => setShowLeaveForm(true)} className="btn btn-primary" style={{ flex: 1 }}>
            <Plus size={16} /> Request Outing / Leave
          </button>
          <button onClick={() => setShowCompForm(true)} className="btn btn-secondary" style={{ flex: 1 }}>
            <MessageSquare size={16} /> Submit Helpdesk Complaint
          </button>
          <button onClick={() => { triggerSOS(student.id, 'Medical Emergency'); alert('SOS Broadcast sent to wardens.'); }} className="btn btn-danger" style={{ padding: '0 16px' }}>
            SOS Emergency
          </button>
        </div>

        
        <div className="card">
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '12px' }}>Your Filed Tickets</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {studentComplaints.length === 0 ? (
              <p style={{ fontSize: '13px', color: '#64748B', fontStyle: 'italic' }}>No active tickets.</p>
            ) : (
              studentComplaints.map(c => (
                <div key={c.id} style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--border)', borderRadius: '6px' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{c.title}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Category: {c.category} • Priority: {c.priority}</div>
                  </div>
                  <span className={`badge ${c.status === 'Resolved' ? 'success' : 'warning'}`}>{c.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <div className="card">
          <h3 style={{ fontSize: '15px', fontWeight: 600, borderBottom: '1px solid var(--border)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CreditCard size={18} style={{ color: 'var(--danger-text)' }} /> Outstanding Ledger
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
            {studentBilling.filter(b => b.status === 'Unpaid').map(bill => (
              <div key={bill.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{bill.description}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Due by {bill.dueDate}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700 }}>${bill.amount.toFixed(2)}</span>
                  <button onClick={() => { payInvoice(bill.id); alert('Payment processed via Stripe.'); }} className="btn btn-primary" style={{ padding: '4px 8px', fontSize: '11px' }}>
                    Pay
                  </button>
                </div>
              </div>
            ))}
            {studentBilling.filter(b => b.status === 'Unpaid').length === 0 && (
              <p style={{ fontSize: '13px', color: '#10B981', fontWeight: 600 }}>All dues are settled.</p>
            )}
          </div>
        </div>

        
        <div className="card">
          <h3 style={{ fontSize: '15px', fontWeight: 600, borderBottom: '1px solid var(--border)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={18} style={{ color: 'var(--warning-text)' }} /> Outing / Leave History
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
            {studentLeaves.map(l => (
              <div key={l.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{l.destination}</span>
                  <span className={`badge ${l.status === 'Approved' ? 'success' : l.status === 'Rejected' ? 'danger' : 'neutral'}`}>{l.status}</span>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Out: {new Date(l.departureDate).toLocaleDateString()} | In: {new Date(l.returnDate).toLocaleDateString()}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', gap: '12px', marginTop: '4px' }}>
                  <span>Parent: {l.parentApproval}</span>
                  <span>Warden: {l.wardenApproval}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      {showLeaveForm && (
        <div className="drawer-backdrop" onClick={() => setShowLeaveForm(false)}>
          <div className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Request Campus Leave Outing</h3>
              <button onClick={() => setShowLeaveForm(false)} className="btn btn-ghost" style={{ padding: '4px' }}>✕</button>
            </div>
            <form onSubmit={handleLeaveSubmit} className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Destination Address</label>
                <input type="text" value={dest} onChange={e => setDest(e.target.value)} placeholder="e.g. Vasant Kunj, New Delhi" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Purpose of Visit</label>
                <input type="text" value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="e.g. Family medical outing" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Departure Timestamp</label>
                <input type="datetime-local" value={depDate} onChange={e => setDepDate(e.target.value)} className="form-control" required />
              </div>
              <div className="form-group">
                <label>Expected Return Timestamp</label>
                <input type="datetime-local" value={retDate} onChange={e => setRetDate(e.target.value)} className="form-control" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '12px' }}>Submit Request</button>
            </form>
          </div>
        </div>
      )}

      {showCompForm && (
        <div className="drawer-backdrop" onClick={() => setShowCompForm(false)}>
          <div className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Submit Maintenance Issue</h3>
              <button onClick={() => setShowCompForm(false)} className="btn btn-ghost" style={{ padding: '4px' }}>✕</button>
            </div>
            <form onSubmit={handleComplaintSubmit} className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Short Title</label>
                <input type="text" value={compTitle} onChange={e => setCompTitle(e.target.value)} placeholder="e.g. Shower faucet leaking" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Issue Category</label>
                <select value={compCategory} onChange={e => setCompCategory(e.target.value as any)} className="form-control">
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Facilities">Facilities/Structural</option>
                  <option value="IT Network">IT/Internet Access</option>
                  <option value="Pest Control">Pest Control</option>
                </select>
              </div>
              <div className="form-group">
                <label>Expected Urgency level</label>
                <select value={compPriority} onChange={e => setCompPriority(e.target.value as any)} className="form-control">
                  <option value="Low">Low (Non-critical)</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High (Immediate inspection)</option>
                  <option value="Critical">Critical (Emergency flood/power)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Issue Description</label>
                <textarea rows={4} value={compDesc} onChange={e => setCompDesc(e.target.value)} placeholder="Provide specific room details..." className="form-control" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '12px' }}>Report Issue</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
