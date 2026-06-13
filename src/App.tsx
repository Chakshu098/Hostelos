import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/modules/LandingPage';
import { AuthScreen } from './components/modules/AuthScreen';
import { CommandCenter } from './components/modules/CommandCenter';
import { AIPredictive } from './components/modules/AIPredictive';
import { CampusTwin } from './components/modules/CampusTwin';
import { StudentIdentity } from './components/modules/StudentIdentity';
import { VisitorSecurity } from './components/modules/VisitorSecurity';
import { WardenCommand } from './components/modules/WardenCommand';
import { EmergencyResponse } from './components/modules/EmergencyResponse';
import { MessIntelligence } from './components/modules/MessIntelligence';
import { FinanceCenter } from './components/modules/FinanceCenter';
import { ExecutiveAnalytics } from './components/modules/ExecutiveAnalytics';
import { StudentPortal } from './components/modules/StudentPortal';

import {
  LayoutDashboard,
  BrainCircuit,
  Building,
  User,
  ShieldAlert,
  Compass,
  AlertTriangle,
  Utensils,
  CreditCard,
  BarChart3,
  LogOut,
  Bell,
  Search
} from 'lucide-react';

export const LogoIcon: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#logoGrad)"/>
    <path d="M2 17L12 22L22 17" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="logoGrad" x1="2" y1="7" x2="22" y2="7" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E40AF"/>
        <stop offset="100%" stopColor="#2563EB"/>
      </linearGradient>
    </defs>
  </svg>
);

const MainShell: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { role, changeRole, students, visitors, sosAlerts, rooms } = useApp();
  const [activeMenu, setActiveMenu] = useState('command');
  const [showNotifications, setShowNotifications] = useState(false);

  const studentsPresent = students.filter(s => s.status === 'In Hostel').length;
  const visitorsActive = visitors.filter(v => v.status === 'Checked-In' || v.status === 'Overdue').length;
  const emergencyAlerts = sosAlerts.filter(s => s.status !== 'Resolved').length;
  const totalBeds = rooms.reduce((acc, r) => acc + r.capacity, 0);
  const occupiedBeds = rooms.reduce((acc, r) => acc + r.occupantIds.length, 0);
  const occupancyPercentage = totalBeds > 0 ? ((occupiedBeds / totalBeds) * 100).toFixed(1) : '0';
  const curfewViolations = 3; 

  const menuItems = [
    { id: 'portal', name: 'Student Portal Console', icon: <User size={15} />, component: <StudentPortal />, roles: ['Student', 'Parent', 'Admin'] },
    { id: 'command', name: 'Operations Command Center', icon: <LayoutDashboard size={15} />, component: <CommandCenter />, roles: ['Admin', 'Warden'] },
    { id: 'predictive', name: 'AI Predictive Operations', icon: <BrainCircuit size={15} />, component: <AIPredictive />, roles: ['Admin'] },
    { id: 'twin', name: 'Digital Campus Twin', icon: <Building size={15} />, component: <CampusTwin />, roles: ['Admin', 'Warden'] },
    { id: 'identity', name: 'Student Digital Identity', icon: <User size={15} />, component: <StudentIdentity />, roles: ['Admin', 'Warden', 'Parent'] },
    { id: 'visitor', name: 'Visitor Security Center', icon: <ShieldAlert size={15} />, component: <VisitorSecurity />, roles: ['Admin', 'Security', 'Warden'] },
    { id: 'warden', name: 'Warden Command Center', icon: <Compass size={15} />, component: <WardenCommand />, roles: ['Warden', 'Admin'] },
    { id: 'emergency', name: 'Emergency Response Center', icon: <AlertTriangle size={15} />, component: <EmergencyResponse />, roles: ['Admin', 'Warden', 'Security'] },
    { id: 'mess', name: 'Smart Mess Intelligence', icon: <Utensils size={15} />, component: <MessIntelligence />, roles: ['Admin', 'Warden', 'Student'] },
    { id: 'finance', name: 'Smart Finance Center', icon: <CreditCard size={15} />, component: <FinanceCenter />, roles: ['Admin'] },
    { id: 'executive', name: 'Executive Analytics Center', icon: <BarChart3 size={15} />, component: <ExecutiveAnalytics />, roles: ['Admin'] }
  ];

  const allowedMenuItems = menuItems.filter(item => item.roles.includes(role));

  
  React.useEffect(() => {
    if (!allowedMenuItems.some(item => item.id === activeMenu)) {
      if (allowedMenuItems.length > 0) {
        setActiveMenu(allowedMenuItems[0].id);
      }
    }
  }, [role]);

  const currentItem = menuItems.find(item => item.id === activeMenu) || allowedMenuItems[0] || menuItems[0];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header" style={{ gap: '8px' }}>
          <LogoIcon size={24} />
          <span className="logo-text">HostelOS <span style={{ color: '#0EA5E9' }}>AI</span></span>
        </div>

        <ul className="sidebar-menu">
          {allowedMenuItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => setActiveMenu(item.id)}
                className={`sidebar-item ${activeMenu === item.id ? 'active' : ''}`}
                style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}
              >
                {item.icon}
                <span>{item.name}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div className="user-avatar" style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800
            }}>
              {role[0]}
            </div>
            <div className="user-info" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="user-name" style={{ color: '#FFFFFF', fontSize: '12px', fontWeight: 700 }}>Dr. Sandeep Rawat</span>
              <span className="user-role" style={{ color: '#94A3B8', fontSize: '10.5px' }}>Role: {role}</span>
            </div>
          </div>
          
          <select
            value={role}
            onChange={e => changeRole(e.target.value as any)}
            className="form-control"
            style={{ fontSize: '11px', padding: '4px', height: '28px', backgroundColor: '#1E293B', color: '#FFFFFF', borderColor: '#334155' }}
          >
            <option value="Admin">Portal: Admin</option>
            <option value="Warden">Portal: Warden</option>
            <option value="Student">Portal: Student</option>
            <option value="Parent">Portal: Parent</option>
            <option value="Security">Portal: Security</option>
          </select>

          <button
            onClick={onLogout}
            className="btn btn-ghost"
            style={{ justifyContent: 'flex-start', padding: '6px 8px', fontSize: '12px', color: '#EF4444', marginTop: '4px' }}
          >
            <LogOut size={14} /> Log Out System
          </button>
        </div>
      </aside>

      <div className="main-content">
        <header className="top-bar">
          <h1 className="page-title">{currentItem.name}</h1>
          
          <div className="top-bar-actions">
            <div className="smart-search">
              <Search size={14} color="#64748B" />
              <input type="text" placeholder="Smart Action Search... (Cmd + K)" />
            </div>

            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="btn btn-ghost"
              style={{ position: 'relative', padding: '6px' }}
            >
              <Bell size={18} />
              {emergencyAlerts > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#EF4444'
                }} />
              )}
            </button>
          </div>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '12px',
          padding: '8px 16px',
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          alignItems: 'center',
          fontSize: '11.5px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#10B981',
              animation: 'pulse 2s infinite'
            }} />
            <span style={{ fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', fontSize: '10px' }}>Live Campus Status</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '9px', fontWeight: 600 }}>STUDENTS PRESENT</span>
            <span style={{ fontWeight: 800, color: 'var(--text-title)' }}>{studentsPresent} / {students.length}</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '9px', fontWeight: 600 }}>VISITORS ACTIVE</span>
            <span style={{ fontWeight: 800, color: 'var(--text-title)' }}>{visitorsActive} Active</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '9px', fontWeight: 600 }}>CURFEW VIOLATIONS</span>
            <span style={{ fontWeight: 800, color: '#EF4444' }}>{curfewViolations} Alerts</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '9px', fontWeight: 600 }}>EMERGENCY ALERTS</span>
            <span style={{ fontWeight: 800, color: emergencyAlerts > 0 ? '#EF4444' : '#10B981' }}>
              {emergencyAlerts} Active
            </span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '9px', fontWeight: 600 }}>OCCUPANCY RATE</span>
            <span style={{ fontWeight: 800, color: 'var(--primary)' }}>{occupancyPercentage}%</span>
          </div>
        </div>

        <main className="scroll-area">
          {currentItem.component}
        </main>
      </div>

      {showNotifications && (
        <div className="drawer-backdrop" onClick={() => setShowNotifications(false)}>
          <div className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 style={{ fontSize: '16px', fontWeight: 600 }}>System Notifications</h3>
              <button onClick={() => setShowNotifications(false)} className="btn btn-ghost" style={{ padding: '4px' }}>✕</button>
            </div>
            <div className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                <span className="badge warning" style={{ marginBottom: '4px' }}>CURFEW DELAY PREDICTION</span>
                <p style={{ fontSize: '13px', color: 'var(--text-title)', fontWeight: 600 }}>Student Ananya Mehta may miss 21:00 PM curfew bounds.</p>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>3 mins ago</span>
              </div>
              <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                <span className="badge success" style={{ marginBottom: '4px' }}>MESS WASTAGE ALERT</span>
                <p style={{ fontSize: '13px', color: 'var(--text-title)', fontWeight: 600 }}>Food waste reduced by 15% following dinner demand adjustment.</p>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>1 hour ago</span>
              </div>
              {emergencyAlerts > 0 && (
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                  <span className="badge danger" style={{ marginBottom: '4px' }}>SOS ACTIVE ALERT</span>
                  <p style={{ fontSize: '13px', color: 'var(--text-title)', fontWeight: 600 }}>Medical emergency reported in Block C Room 202.</p>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Just Now</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<'landing' | 'auth' | 'app'>('landing');

  return (
    <AppProvider>
      {screen === 'landing' && (
        <LandingPage onLoginClick={() => setScreen('auth')} />
      )}
      {screen === 'auth' && (
        <AuthScreen onAuthSuccess={() => setScreen('app')} />
      )}
      {screen === 'app' && (
        <MainShell onLogout={() => setScreen('landing')} />
      )}
    </AppProvider>
  );
}
