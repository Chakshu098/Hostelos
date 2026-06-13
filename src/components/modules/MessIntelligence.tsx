import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, Sparkles } from 'lucide-react';

export const MessIntelligence: React.FC = () => {
  const { messMenus } = useApp();
  const [selectedDay, setSelectedDay] = useState('Monday');

  const activeMenu = messMenus.find(m => m.day === selectedDay) || messMenus[0];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '16px' }}>
      
      <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 700 }}>Central Kitchen Intelligence</h2>
          <select value={selectedDay} onChange={e => setSelectedDay(e.target.value)} className="form-control" style={{ width: '130px' }}>
            {messMenus.map(m => (
              <option key={m.day} value={m.day}>{m.day}</option>
            ))}
          </select>
        </div>

        <div style={{ borderRadius: '6px', overflow: 'hidden', marginBottom: '16px', border: '1px solid var(--border)' }}>
          <img src="/mess_food.png" alt="Central Kitchen Dining Hall" style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          <div style={{ padding: '12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>BREAKFAST MENU</span>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-title)', marginTop: '4px' }}>{activeMenu.breakfast}</p>
          </div>

          <div style={{ padding: '12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>LUNCH MENU</span>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-title)', marginTop: '4px' }}>{activeMenu.lunch}</p>
          </div>

          <div style={{ padding: '12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>DINNER MENU</span>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-title)', marginTop: '4px' }}>{activeMenu.dinner}</p>
          </div>

          <div style={{ padding: '12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>DIETARY TAGS</span>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-title)', marginTop: '4px' }}>High Protein • Balanced vegetarian</p>
          </div>
        </div>

        <h3 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>Diners Check-In Logs</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
              <span>Lunch checkins</span>
              <span>{activeMenu.attendance.lunch} / 1200 Diners</span>
            </div>
            <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${(activeMenu.attendance.lunch / 1200) * 100}%`, height: '100%', backgroundColor: 'var(--primary)' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
              <span>Dinner checkins</span>
              <span>{activeMenu.attendance.dinner} / 1200 Diners</span>
            </div>
            <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${(activeMenu.attendance.dinner / 1200) * 100}%`, height: '100%', backgroundColor: 'var(--accent)' }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="card">
          <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '8px', marginBottom: '12px' }}>Garbage Weighing Monitor</h3>
          
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'var(--danger-light)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              color: 'var(--danger-text)'
            }}>
              {activeMenu.wasteKg} kg
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '13px' }}>Waste index loss: ${(activeMenu.wasteKg * 4.2).toFixed(2)}</div>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>Carbon impact carbon score is {(activeMenu.wasteKg * 2.1).toFixed(1)} kg CO₂</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '8px', marginBottom: '12px' }}>Satisfaction logs</h3>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 800 }}>{activeMenu.sentimentScore}</div>
            <div style={{ display: 'flex', gap: '2px', color: '#F59E0B' }}>
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  size={14}
                  fill={idx < Math.floor(activeMenu.sentimentScore) ? '#F59E0B' : 'none'}
                  color="#F59E0B"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{ borderLeft: '3px solid var(--primary)', backgroundColor: 'var(--accent-light)' }}>
          <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} /> AI Kitchen Tuning
          </h4>
          <p style={{ fontSize: '11px', color: 'var(--text-body)', marginTop: '4px', lineHeight: 1.4 }}>
            Reducing lunch rice volume by 15% on Saturdays prevents carbon food wastage while saving an estimated $420.00 weekly.
          </p>
        </div>
      </div>
    </div>
  );
};
