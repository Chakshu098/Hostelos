import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Eye, EyeOff, Mail, Lock } from 'lucide-react';

interface Props {
  onAuthSuccess: () => void;
}

type AuthTab = 'login' | 'register' | 'forgot' | '2fa';

const LogoIcon: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#authLogoGrad)"/>
    <path d="M2 17L12 22L22 17" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="authLogoGrad" x1="2" y1="7" x2="22" y2="7" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E40AF"/>
        <stop offset="100%" stopColor="#2563EB"/>
      </linearGradient>
    </defs>
  </svg>
);

export const AuthScreen: React.FC<Props> = ({ onAuthSuccess }) => {
  const { role, changeRole } = useApp();
  const [tab, setTab] = useState<AuthTab>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [code2fa, setCode2fa] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const rolesList: { id: typeof role; name: string }[] = [
    { id: 'Student', name: 'Student' },
    { id: 'Parent', name: 'Parent' },
    { id: 'Warden', name: 'Warden' },
    { id: 'Admin', name: 'Administrator' },
    { id: 'Security', name: 'Security' },
    { id: 'Maintenance', name: 'Maintenance Staff' }
  ];

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (tab === 'login') {
      if (!email || !password) {
        setErrorMessage('Please fill in institutional email and password credentials.');
        return;
      }
      
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        onAuthSuccess();
      }, 400);
    } else if (tab === 'register') {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setTab('login');
      }, 1000);
    }
  };

  const handle2faSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const joined = code2fa.join('');
    if (joined.length < 6) {
      setErrorMessage('Please type the full 6-digit authentication token.');
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess();
    }, 800);
  };

  const handleCodeChange = (index: number, val: string) => {
    if (isNaN(Number(val))) return;
    const nextCode = [...code2fa];
    nextCode[index] = val.slice(-1);
    setCode2fa(nextCode);

    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      backgroundColor: 'var(--background)',
      color: 'var(--text-body)'
    }}>
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #0B0F19 0%, #1E40AF 100%)',
        color: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        position: 'relative',
        overflow: 'hidden',
        borderRight: '1px solid var(--border)'
      }} className="hidden md:flex">
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '32px',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--border)'
          }}>
            <ShieldCheck size={28} color="#0EA5E9" />
          </div>
          
          <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: '16px', letterSpacing: '-0.02em' }}>
            HostelOS AI Security Shield
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-body)', lineHeight: 1.6, maxWidth: '440px' }}>
            Accessing university residential systems requires secure Single Sign-On (SSO) authentication. System alerts and tracking metrics are encrypted.
          </p>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(14, 165, 233, 0.1)',
          filter: 'blur(60px)'
        }} />
      </div>

      <div style={{
        width: '560px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px',
        backgroundColor: 'var(--surface)',
        borderLeft: '1px solid var(--border)'
      }}>
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <LogoIcon size={26} />
            <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-title)' }}>HostelOS <span style={{ color: '#0EA5E9' }}>AI</span></span>
          </div>
          <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-title)' }}>
            {tab === 'login' && 'Sign in to your account'}
            {tab === 'register' && 'Create institutional account'}
            {tab === 'forgot' && 'Reset portal access credentials'}
            {tab === '2fa' && 'Verification Check'}
          </h3>
          <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
            {tab === '2fa' ? 'Enter the 2FA code sent to your registered device.' : 'Select your access portal below to proceed.'}
          </p>
        </div>

        {tab !== '2fa' && (
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '11px', fontWeight: 750, color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Portal Role Context</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
              {rolesList.map(r => (
                <button
                  key={r.id}
                  onClick={() => changeRole(r.id)}
                  style={{
                    padding: '8px 4px',
                    fontSize: '11px',
                    fontWeight: 600,
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: role === r.id ? 'var(--primary)' : 'var(--border)',
                    backgroundColor: role === r.id ? 'rgba(37, 99, 235, 0.15)' : 'var(--background)',
                    color: role === r.id ? 'var(--text-title)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {errorMessage && (
          <div style={{
            backgroundColor: 'var(--danger-light)',
            border: '1px solid var(--danger)',
            color: 'var(--danger-text)',
            padding: '12px',
            borderRadius: '6px',
            fontSize: '13px',
            marginBottom: '20px'
          }}>
            {errorMessage}
          </div>
        )}

        {tab === 'login' || tab === 'register' ? (
          <form onSubmit={handleAuthSubmit}>
            <div className="form-group">
              <label style={{ color: 'var(--text-title)', fontSize: '11px', fontWeight: 700 }}>Institutional Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94A3B8' }} />
                <input
                  type="email"
                  placeholder="name@university.edu"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="form-control"
                  style={{ paddingLeft: '38px', width: '100%' }}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '12px' }}>
              <label style={{ color: 'var(--text-title)', fontSize: '11px', fontWeight: 700 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94A3B8' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="form-control"
                  style={{ paddingLeft: '38px', paddingRight: '38px', width: '100%' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '10px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#94A3B8'
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {tab === 'login' && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', marginTop: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer', color: 'var(--text-body)' }}>
                  <input type="checkbox" style={{ accentColor: '#2563EB' }} /> Keep me signed in
                </label>
                <button
                  type="button"
                  onClick={() => setTab('forgot')}
                  style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '13.5px', marginTop: '12px' }} disabled={loading}>
              {loading ? 'Processing Secure Handshake...' : tab === 'login' ? 'Proceed with Authentication' : 'Create Portal Access Account'}
            </button>

            {tab === 'login' ? (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '20px' }}>
                New student or employee?{' '}
                <button type="button" onClick={() => setTab('register')} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 700, cursor: 'pointer' }}>
                  Register here
                </button>
              </p>
            ) : (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '20px' }}>
                Already registered?{' '}
                <button type="button" onClick={() => setTab('login')} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 700, cursor: 'pointer' }}>
                  Sign in here
                </button>
              </p>
            )}
          </form>
        ) : tab === 'forgot' ? (
          <form onSubmit={(e) => { e.preventDefault(); alert('Password reset verification email sent to registered account.'); setTab('login'); }}>
            <div className="form-group">
              <label style={{ color: 'var(--text-title)', fontSize: '11px', fontWeight: 700 }}>Registered Institutional Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94A3B8' }} />
                <input
                  type="email"
                  placeholder="name@university.edu"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="form-control"
                  style={{ paddingLeft: '38px', width: '100%' }}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '13.5px', marginTop: '16px' }}>
              Send Reset Code link
            </button>

            <button
              type="button"
              onClick={() => setTab('login')}
              className="btn btn-secondary"
              style={{ width: '100%', padding: '12px', fontSize: '13.5px', marginTop: '12px' }}
            >
              Back to Login
            </button>
          </form>
        ) : (
          <form onSubmit={handle2faSubmit}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
              {code2fa.map((char, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  value={char}
                  onChange={e => handleCodeChange(index, e.target.value)}
                  maxLength={1}
                  style={{
                    width: '48px',
                    height: '48px',
                    textAlign: 'center',
                    fontSize: '20px',
                    fontWeight: 700,
                    borderRadius: '8px',
                    border: '2px solid var(--border)',
                    outline: 'none',
                    backgroundColor: 'var(--background)',
                    color: 'var(--text-title)'
                  }}
                />
              ))}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '13.5px' }} disabled={loading}>
              {loading ? 'Checking Authenticator Token...' : 'Verify & Continue'}
            </button>

            <button
              type="button"
              onClick={() => setTab('login')}
              className="btn btn-ghost"
              style={{ width: '100%', padding: '12px', fontSize: '13.5px', marginTop: '12px' }}
            >
              Change login details
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
