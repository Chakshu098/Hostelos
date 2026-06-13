import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrendingUp } from 'lucide-react';

export const FinanceCenter: React.FC = () => {
  const { billing, payInvoice } = useApp();

  const totalBilled = billing.reduce((sum, b) => sum + b.amount, 0);
  const collected = billing.reduce((sum, b) => b.status === 'Paid' ? sum + b.amount : sum, 0);
  const collectionRate = totalBilled ? ((collected / totalBilled) * 100).toFixed(1) : '92.4';

  const getStatusBadge = (s: typeof billing[0]['status']) => {
    switch (s) {
      case 'Paid': return <span className="badge success">Paid</span>;
      case 'Unpaid': return <span className="badge warning">Unpaid</span>;
      case 'Overdue': return <span className="badge danger">Overdue</span>;
      default: return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      <div className="card-grid grid-cols-3">
        <div className="card">
          <div className="card-title">Total Receivables</div>
          <div className="card-value">${totalBilled.toFixed(2)}</div>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Term 1 academic ledger collections</p>
        </div>

        <div className="card">
          <div className="card-title">Payments Settled</div>
          <div className="card-value" style={{ color: '#10B981' }}>${collected.toFixed(2)}</div>
          <p style={{ fontSize: '11px', color: '#10B981', fontWeight: 600, marginTop: '4px' }}>Collections rate: {collectionRate}%</p>
        </div>

        <div className="card" style={{ borderLeft: '3px solid var(--danger)' }}>
          <div className="card-title">Outstanding Balances</div>
          <div className="card-value">${(totalBilled - collected).toFixed(2)}</div>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Reminders dispatched automatically</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '8fr 4fr', gap: '16px' }}>
        
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '12px' }}>Transaction Ledger Records</h3>
          
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {billing.map(bill => (
                <tr key={bill.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{bill.studentName}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{bill.rollNumber}</div>
                  </td>
                  <td style={{ fontSize: '12px' }}>{bill.description}</td>
                  <td><span className="badge neutral">{bill.category}</span></td>
                  <td style={{ fontWeight: 700 }}>${bill.amount.toFixed(2)}</td>
                  <td>{getStatusBadge(bill.status)}</td>
                  <td>
                    {bill.status !== 'Paid' ? (
                      <button
                        onClick={() => { payInvoice(bill.id); alert('Invoice payment registered.'); }}
                        className="btn btn-primary"
                        style={{ padding: '4px 8px', fontSize: '11px' }}
                      >
                        Force Pay
                      </button>
                    ) : (
                      <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>N/A</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="card">
            <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '8px', marginBottom: '12px' }}>Electricity Billing Meter</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '2px' }}>
                  <span>Block C (Women)</span>
                  <span style={{ fontWeight: 700 }}>4,200 KWh</span>
                </div>
                <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '70%', height: '100%', backgroundColor: 'var(--primary)' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '2px' }}>
                  <span>Block A (Men)</span>
                  <span style={{ fontWeight: 700 }}>5,800 KWh</span>
                </div>
                <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '85%', height: '100%', backgroundColor: 'var(--primary)' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ borderLeft: '3px solid var(--success)', backgroundColor: 'var(--success-light)' }}>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--success-text)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingUp size={14} /> Solar Feed Optimizer
            </h4>
            <p style={{ fontSize: '11px', color: 'var(--text-body)', marginTop: '4px', lineHeight: 1.4 }}>
              Peak AC grid consumption shifts to afternoons. Pre-charging backup cells saves $140.00 daily.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
