import React, { useState } from 'react';
import { 
  Users, 
  Activity, 
  Zap, 
  CheckCircle, 
  ArrowRight, 
  Building, 
  Check, 
  FileText, 
  Lock, 
  UserCheck 
} from 'lucide-react';

interface Props {
  onLoginClick: () => void;
}

const LogoIcon: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#landingLogoGrad)"/>
    <path d="M2 17L12 22L22 17" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="landingLogoGrad" x1="2" y1="7" x2="22" y2="7" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E40AF"/>
        <stop offset="100%" stopColor="#2563EB"/>
      </linearGradient>
    </defs>
  </svg>
);

export const LandingPage: React.FC<Props> = ({ onLoginClick }) => {
  const [activeSolution, setActiveSolution] = useState<'admin' | 'warden' | 'student' | 'finance' | 'it'>('admin');
  const [emailInput, setEmailInput] = useState('');
  const [accessRequested, setAccessRequested] = useState(false);
  
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactInst, setContactInst] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleRequestAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setAccessRequested(true);
      setEmailInput('');
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail) {
      setContactSubmitted(true);
      setContactName('');
      setContactEmail('');
      setContactInst('');
      setContactMsg('');
    }
  };

  const solutions = {
    admin: {
      title: "For University Admins",
      description: "Establish complete control over campus-wide residential spaces. Drive operational health indexes up and administrative overhead down.",
      bullets: [
        "Centralize residential operations across multi-campus networks",
        "Data-driven decision making via real-time telemetry dashboards",
        "Automated FERPA, GDPR, and safety compliance audits",
        "Reduce manual staffing workloads by up to 90%"
      ]
    },
    warden: {
      title: "For Hostel Wardens",
      description: "Manage day-to-day hostel life without being buried in paperwork. Keep tabs on student safety, roll-calls, and curfew warnings.",
      bullets: [
        "Automated check-ins and roll-calls synced with smart gate passes",
        "Curfew risk forecasts flagging potential late returns early",
        "Simplified digital leave approval workflows with parental confirmation",
        "Direct emergency dispatcher alerts on warden mobile terminals"
      ]
    },
    student: {
      title: "For Students",
      description: "A modern, frictionless living experience. Stay compliant, pay dues, and resolve complaints instantly from a single mobile pass.",
      bullets: [
        "AI roommate matching based on lifestyles, majors, and habits",
        "Instant digital gate passes with automatic parental approval hooks",
        "Mobile-first ticket builder for facilities and plumbing repairs",
        "Transparent utility meter logs and direct Stripe payment checkouts"
      ]
    },
    finance: {
      title: "For Finance Teams",
      description: "Automate high-volume student housing payments, billing cycles, and utility accounting with institutional safeguards.",
      bullets: [
        "Integrated billing grids for semester fees and mess plans",
        "Hourly AC electricity consumption logs linked directly to room dues",
        "Smart collection reminders with automated late fee forecasting",
        "Stripe-powered payment checkouts with direct bank settlements"
      ]
    },
    it: {
      title: "For IT Departments",
      description: "Enterprise-grade infrastructure built for scalability, strict data security, and seamless developer control.",
      bullets: [
        "Frictionless Single Sign-On (SSO) integrations (OAuth, SAML, Azure AD)",
        "Granular role-based access controls (RBAC) across campus divisions",
        "Open API endpoints for registrar database syncing and ERP hookups",
        "Full data privacy compliance with database encryption at rest"
      ]
    }
  };

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif" }}>
      <header style={{
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E2E8F0',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        zIndex: 100,
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <LogoIcon size={26} />
          <span style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>HostelOS <span style={{ color: '#0EA5E9' }}>AI</span></span>
        </div>
        
        <nav style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          <a href="#features" style={{ textDecoration: 'none', color: '#64748B', fontSize: '13.5px', fontWeight: 600 }}>Features</a>
          <a href="#solutions" style={{ textDecoration: 'none', color: '#64748B', fontSize: '13.5px', fontWeight: 600 }}>Solutions</a>
          <a href="#pricing" style={{ textDecoration: 'none', color: '#64748B', fontSize: '13.5px', fontWeight: 600 }}>Pricing</a>
          <a href="#about" style={{ textDecoration: 'none', color: '#64748B', fontSize: '13.5px', fontWeight: 600 }}>About</a>
          <a href="#resources" style={{ textDecoration: 'none', color: '#64748B', fontSize: '13.5px', fontWeight: 600 }}>Resources</a>
          <a href="#contact" style={{ textDecoration: 'none', color: '#64748B', fontSize: '13.5px', fontWeight: 600 }}>Contact</a>
        </nav>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onLoginClick} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12.5px' }}>Sign In</button>
          <a href="#contact" className="btn btn-primary" style={{ textDecoration: 'none', padding: '6px 12px', fontSize: '12.5px' }}>Book Demo</a>
        </div>
      </header>

      <section style={{ padding: '80px 40px 60px 40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '6.5fr 5.5fr', gap: '48px', alignItems: 'center' }}>
          <div>
            <span style={{
              display: 'inline-block',
              backgroundColor: '#EFF6FF',
              color: '#2563EB',
              fontWeight: 700,
              fontSize: '11px',
              padding: '4px 10px',
              borderRadius: '999px',
              marginBottom: '16px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              border: '1px solid #BFDBFE'
            }}>Next-Gen Residential OS</span>
            <h1 style={{ fontSize: '46px', fontWeight: 900, color: '#0F172A', lineHeight: 1.1, marginBottom: '16px', letterSpacing: '-0.03em' }}>
              AI-Powered Hostel Management for Modern Universities
            </h1>
            <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.6, marginBottom: '28px' }}>
              Optimize room occupancy, automate student allocations, streamline operations, and deliver a better campus living experience. Used by IITs, NITs, and residential complexes.
            </p>
            
            <form onSubmit={handleRequestAccess} style={{ display: 'flex', gap: '8px', maxWidth: '460px' }}>
              <input
                type="email"
                placeholder="Enter institutional email..."
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                required
                className="form-control"
                style={{ flex: 1, padding: '10px 14px', fontSize: '13px' }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0 16px', fontSize: '13px' }}>
                Request Access
              </button>
            </form>
            
            {accessRequested && (
              <div style={{ marginTop: '12px', color: '#10B981', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600 }}>
                <CheckCircle size={15} /> Access request submitted. Our team will verify and reach out.
              </div>
            )}
          </div>

          <div style={{
            background: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <div style={{ borderRadius: '6px', overflow: 'hidden', marginBottom: '16px', border: '1px solid #E2E8F0' }}>
              <img src="/campus_housing.png" alt="University Campus Housing" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            </div>

            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #E2E8F0', paddingBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>IIT Delhi Residential Hub (AI Matcher)</span>
              <span className="badge success">Active</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ background: '#fff', border: '1px solid #E2E8F0', padding: '10px 12px', borderRadius: '6px', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-title)' }}>Aarav Sharma & Rohan Verma</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Night owl study schedules | CS/EE Majors</div>
                </div>
                <div style={{ color: '#2563EB', fontWeight: 800, fontSize: '13px' }}>96% Match</div>
              </div>

              <div style={{ background: '#fff', border: '1px solid #E2E8F0', padding: '10px 12px', borderRadius: '6px', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-title)' }}>Ananya Mehta & Tanya Sen</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Early-bird schedule | Vegetarian preferences</div>
                </div>
                <div style={{ color: '#2563EB', fontWeight: 800, fontSize: '13px' }}>92% Match</div>
              </div>

              <div style={{ background: '#fff', border: '1px solid #E2E8F0', padding: '10px 12px', borderRadius: '6px', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', opacity: 0.7 }}>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-title)' }}>Kabir Das & Siddharth Roy</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Irregular sleep schedules | Library study habits</div>
                </div>
                <div style={{ color: '#64748B', fontWeight: 800, fontSize: '13px' }}>84% Match</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', padding: '32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 40px', textAlign: 'center' }}>
          <div>
            <h3 style={{ fontSize: '28px', fontWeight: 850, color: '#2563EB' }}>100,000+</h3>
            <p style={{ fontSize: '11px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', letterSpacing: '0.05em' }}>Active Students</p>
          </div>
          <div style={{ borderLeft: '1px solid #E2E8F0' }}>
            <h3 style={{ fontSize: '28px', fontWeight: 850, color: '#2563EB' }}>98%</h3>
            <p style={{ fontSize: '11px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', letterSpacing: '0.05em' }}>Occupancy Accuracy</p>
          </div>
          <div style={{ borderLeft: '1px solid #E2E8F0' }}>
            <h3 style={{ fontSize: '28px', fontWeight: 850, color: '#2563EB' }}>50+</h3>
            <p style={{ fontSize: '11px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', letterSpacing: '0.05em' }}>Institutions Deployed</p>
          </div>
          <div style={{ borderLeft: '1px solid #E2E8F0' }}>
            <h3 style={{ fontSize: '28px', fontWeight: 850, color: '#2563EB' }}>90%</h3>
            <p style={{ fontSize: '11px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', letterSpacing: '0.05em' }}>Faster Admin Ops</p>
          </div>
        </div>
      </section>

      <section id="features" style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '10px', color: '#2563EB', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>System Capacities</span>
          <h2 style={{ fontSize: '30px', fontWeight: 850, color: '#0F172A', marginTop: '4px', letterSpacing: '-0.02em' }}>
            All the Tools You Need to Run Smarter Residences
          </h2>
          <p style={{ fontSize: '14.5px', color: '#64748B', maxWidth: '560px', margin: '8px auto 0 auto', lineHeight: 1.5 }}>
            Powerful features built to simplify operations, improve safety metrics, and enhance student experiences.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '20px', background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Users style={{ color: '#2563EB' }} size={20} />
              <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F172A' }}>AI Room Allocation</h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5 }}>
              Smart compatibility matching based on lifestyle preferences, sleeping habits, and department majors.
            </p>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '20px', background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Building style={{ color: '#2563EB' }} size={20} />
              <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F172A' }}>Occupancy Management</h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5 }}>
              Real-time block, floor, and room inventory monitoring with detailed visual mapping indicators.
            </p>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '20px', background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <UserCheck style={{ color: '#2563EB' }} size={20} />
              <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F172A' }}>Visitor Management</h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5 }}>
              Secure digital gate check-ins, webcam verification scans, and automated host verification notifications.
            </p>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '20px', background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Activity style={{ color: '#2563EB' }} size={20} />
              <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F172A' }}>Mess & Food Analytics</h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5 }}>
              Predict student dining attendance levels, prevent kitchen wastage, and track daily satisfaction scores.
            </p>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '20px', background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <FileText style={{ color: '#2563EB' }} size={20} />
              <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F172A' }}>Maintenance Management</h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5 }}>
              Jira-style workflow board for facilities ticketing with automated AI priority classifications.
            </p>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '20px', background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Zap style={{ color: '#2563EB' }} size={20} />
              <h3 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F172A' }}>Finance & Billing</h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5 }}>
              Automated invoice tracking, outstanding payment alerts, and integrated Stripe checkout gateways.
            </p>
          </div>
        </div>
      </section>

      <section id="solutions" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', padding: '80px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ fontSize: '10px', color: '#2563EB', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tailored Audiences</span>
            <h2 style={{ fontSize: '30px', fontWeight: 850, color: '#0F172A', marginTop: '4px', letterSpacing: '-0.02em' }}>
              Solutions for Every Campus Need
            </h2>
            <p style={{ fontSize: '14.5px', color: '#64748B', maxWidth: '560px', margin: '8px auto 0 auto', lineHeight: 1.5 }}>
              Custom portals engineered to solve the specific operational challenges of all campus stakeholders.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '4fr 8fr', gap: '24px', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {(Object.keys(solutions) as Array<keyof typeof solutions>).map(key => (
                <button
                  key={key}
                  onClick={() => setActiveSolution(key)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 16px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: activeSolution === key ? '#2563EB' : 'transparent',
                    backgroundColor: activeSolution === key ? '#E0F2FE' : 'transparent',
                    color: activeSolution === key ? '#2563EB' : '#475569',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {solutions[key].title}
                </button>
              ))}
            </div>

            <div style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              padding: '32px',
              boxShadow: 'var(--shadow-md)',
              minHeight: '260px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', marginBottom: '8px' }}>
                  {solutions[activeSolution].title}
                </h3>
                <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.6, marginBottom: '20px' }}>
                  {solutions[activeSolution].description}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {solutions[activeSolution].bullets.map((b, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12.5px', color: '#334155' }}>
                      <CheckCircle size={14} color="#10B981" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '24px', borderTop: '1px solid #F1F5F9', paddingTop: '16px' }}>
                <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#2563EB', fontSize: '13px', fontWeight: 700, textDecoration: 'none' }}>
                  Learn More <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '10px', color: '#2563EB', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Flexible Licensing</span>
          <h2 style={{ fontSize: '30px', fontWeight: 850, color: '#0F172A', marginTop: '4px', letterSpacing: '-0.02em' }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{ fontSize: '14.5px', color: '#64748B', maxWidth: '560px', margin: '8px auto 0 auto', lineHeight: 1.5 }}>
            Choose the license tier that fits your university size. Enterprise plans include tailored deployment mapping.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', alignItems: 'stretch' }}>
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '8px', padding: '28px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifySelf: 'stretch', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
            <div>
              <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Essential Plan</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', margin: '12px 0 6px 0' }}>
                <span style={{ fontSize: '28px', fontWeight: 900, color: '#0F172A' }}>$25</span>
                <span style={{ fontSize: '12px', color: '#64748B' }}>/ student / year</span>
              </div>
              <p style={{ fontSize: '12.5px', color: '#64748B', marginBottom: '20px' }}>For small institutions getting started with digital operations.</p>
              
              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Core hostel management</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Room allocation grids</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Visitor entry registers</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Basic system reports</div>
              </div>
            </div>
            <button onClick={onLoginClick} className="btn btn-secondary" style={{ width: '100%', marginTop: '24px' }}>Get Started</button>
          </div>

          <div style={{ border: '2px solid #2563EB', borderRadius: '8px', padding: '28px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifySelf: 'stretch', justifyContent: 'space-between', boxShadow: 'var(--shadow-md)', position: 'relative' }}>
            <span style={{
              position: 'absolute',
              top: '-12px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#2563EB',
              color: '#fff',
              fontSize: '10px',
              fontWeight: 800,
              padding: '2px 12px',
              borderRadius: '999px',
              textTransform: 'uppercase'
            }}>Most Popular</span>
            
            <div>
              <span style={{ fontSize: '11px', color: '#2563EB', fontWeight: 800, textTransform: 'uppercase' }}>Professional Plan</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', margin: '12px 0 6px 0' }}>
                <span style={{ fontSize: '28px', fontWeight: 900, color: '#0F172A' }}>$45</span>
                <span style={{ fontSize: '12px', color: '#64748B' }}>/ student / year</span>
              </div>
              <p style={{ fontSize: '12.5px', color: '#64748B', marginBottom: '20px' }}>For growing institutions with advanced operational needs.</p>
              
              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> All Essential features</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> AI roommate matching</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Mess consumption analytics</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Helpdesk ticket escalations</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Priority email support</div>
              </div>
            </div>
            <button onClick={onLoginClick} className="btn btn-primary" style={{ width: '100%', marginTop: '24px' }}>Book Demo</button>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '8px', padding: '28px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifySelf: 'stretch', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
            <div>
              <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Enterprise Plan</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', margin: '12px 0 6px 0' }}>
                <span style={{ fontSize: '28px', fontWeight: 900, color: '#0F172A' }}>Custom</span>
              </div>
              <p style={{ fontSize: '12.5px', color: '#64748B', marginBottom: '20px' }}>For large universities with custom hosting and integrations.</p>
              
              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> All Professional features</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Custom digital twin mapping</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> Advanced analytics dashboard</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> REST API database sync hooks</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12px', color: '#334155' }}><Check size={14} color="#2563EB" /> 24/7 Dedicated account manager</div>
              </div>
            </div>
            <a href="#contact" className="btn btn-secondary" style={{ textDecoration: 'none', textAlign: 'center', width: '100%', marginTop: '24px' }}>Contact Sales</a>
          </div>
        </div>
      </section>

      <section id="about" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', padding: '80px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '6fr 6fr', gap: '40px', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '10px', color: '#2563EB', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>campuses first</span>
              <h2 style={{ fontSize: '32px', fontWeight: 850, color: '#0F172A', marginTop: '4px', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                Built for Campuses. Backed by Experience.
              </h2>
              <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.6, marginTop: '16px', marginBottom: '24px' }}>
                HostelOS AI is an enterprise-grade residential operations platform engineered specifically for leading residential universities and student housings. Our mission is to automate residential workflows through technology, intelligence, and unified data networks.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ background: '#FFFFFF', padding: '16px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '20px', fontWeight: 800, color: '#2563EB' }}>50+ Deployed</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Residential institutes trust our infrastructure.</div>
                </div>

                <div style={{ background: '#FFFFFF', padding: '16px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '20px', fontWeight: 800, color: '#2563EB' }}>4.8 / 5 Rating</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Student and administrator review index.</div>
                </div>
              </div>
            </div>

            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', boxShadow: 'var(--shadow-lg)', border: '1px solid #E2E8F0' }}>
              <img
                src="/campus_housing.png"
                alt="Modern university student housing complex architectural rendering"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 100%)',
                color: '#fff',
                padding: '16px',
                fontSize: '11px',
                fontWeight: 600
              }}>
                Mock architectural render of modernized IIT campus housing complexes powered by HostelOS AI
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '30px', fontWeight: 850, color: '#0F172A', letterSpacing: '-0.02em' }}>
            Loved by Institutions, Trusted by Users
          </h2>
          <p style={{ fontSize: '14.5px', color: '#64748B', marginTop: '4px' }}>
            Hear what students, wardens, and deans say about HostelOS AI.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '24px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifySelf: 'stretch', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
            <p style={{ fontSize: '13.5px', fontStyle: 'italic', color: '#475569', lineHeight: 1.6 }}>
              "HostelOS AI transformed our residential operations. Room allocation that used to take three weeks is now resolved automatically in four hours, with a 94% student satisfaction rate."
            </p>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '20px', borderTop: '1px solid #F1F5F9', paddingTop: '12px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#E0F2FE', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '12px' }}>SR</div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>Dr. Rajat Moona</h4>
                <span style={{ fontSize: '11px', color: '#64748B' }}>Dean Student Affairs, IIT Bombay</span>
              </div>
            </div>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '24px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifySelf: 'stretch', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
            <p style={{ fontSize: '13.5px', fontStyle: 'italic', color: '#475569', lineHeight: 1.6 }}>
              "The mess analytics and student feedback system helped us reduce food waste by 33% within a single semester. We finally have data-driven kitchen operations."
            </p>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '20px', borderTop: '1px solid #F1F5F9', paddingTop: '12px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#E0F2FE', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '12px' }}>MD</div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>Prof. Meenakshi D'Souza</h4>
                <span style={{ fontSize: '11px', color: '#64748B' }}>Chief Warden, NIT Trichy</span>
              </div>
            </div>
          </div>

          <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', padding: '24px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifySelf: 'stretch', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
            <p style={{ fontSize: '13.5px', fontStyle: 'italic', color: '#475569', lineHeight: 1.6 }}>
              "Our students love the app! It's easy to raise requests, check announcements, and provide feedback immediately. No more queueing at office counters."
            </p>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '20px', borderTop: '1px solid #F1F5F9', paddingTop: '12px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#E0F2FE', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '12px' }}>AM</div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>Ananya Verma</h4>
                <span style={{ fontSize: '11px', color: '#64748B' }}>2nd Year, CSE, BITS Pilani</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="resources" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', padding: '80px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '30px', fontWeight: 850, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Resources to Help You Stay Ahead
            </h2>
            <p style={{ fontSize: '14.5px', color: '#64748B', marginTop: '4px' }}>
              Guides, case studies, and insights from the world of campus housing operations.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', background: '#FFFFFF', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ height: '140px', backgroundColor: '#E0F2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
                <Zap size={48} />
              </div>
              <div style={{ padding: '16px' }}>
                <span className="badge primary" style={{ marginBottom: '8px' }}>Blog</span>
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0F172A', marginBottom: '8px' }}>5 Ways AI is Transforming Hostel Management</h4>
                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.5 }}>Explore how machine learning model forecasting helps wardens mitigate utility spikes and safety risks.</p>
              </div>
            </div>

            <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', background: '#FFFFFF', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ height: '140px', backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
                <Building size={48} />
              </div>
              <div style={{ padding: '16px' }}>
                <span className="badge success" style={{ marginBottom: '8px' }}>Case Study</span>
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0F172A', marginBottom: '8px' }}>How IIT Delhi Achieved 98% Occupancy Accuracy</h4>
                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.5 }}>Analysis of smart allocations matrices deployed across campus housing blocks last term.</p>
              </div>
            </div>

            <div style={{ border: '1px solid #E2E8F0', borderRadius: '6px', background: '#FFFFFF', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ height: '140px', backgroundColor: '#E0F2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
                <FileText size={48} />
              </div>
              <div style={{ padding: '16px' }}>
                <span className="badge primary" style={{ marginBottom: '8px' }}>Guide</span>
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0F172A', marginBottom: '8px' }}>Complete Guide to Digital Hostel Management</h4>
                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.5 }}>A complete handbook detailing compliance frameworks, safety checks, and Stripe setups.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '48px', alignItems: 'start' }}>
          <div>
            <span style={{ fontSize: '10px', color: '#2563EB', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Get in Touch</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, color: '#0F172A', marginTop: '4px', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              Let's Build Smarter Campuses Together
            </h2>
            <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.6, marginTop: '16px', marginBottom: '24px' }}>
              Have questions or want a custom institution demo? Write to us, and our campus operations engineering team will get in touch with you.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', color: '#475569' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building size={16} color="#2563EB" />
                <span>Office: IIT Metro campus hub sector 4, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lock size={16} color="#2563EB" />
                <span>Encrypted secure hosting compliant with MEIT regulations</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '28px', border: '1px solid #E2E8F0', borderRadius: '8px', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', marginBottom: '16px' }}>Request a Guided Demo</h3>
            
            {contactSubmitted ? (
              <div style={{ backgroundColor: '#D1FAE5', border: '1px solid #A7F3D0', color: '#065F46', padding: '16px', borderRadius: '6px', textAlign: 'center' }}>
                <CheckCircle size={24} style={{ display: 'block', margin: '0 auto 8px auto' }} />
                <h4 style={{ fontWeight: 800, fontSize: '14.5px' }}>Demo Scheduled Successfully!</h4>
                <p style={{ fontSize: '12.5px', marginTop: '4px', color: '#047857' }}>We have emailed a calendar invitation. Check your inbox.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="form-group">
                  <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748B' }}>Full Name</label>
                  <input type="text" value={contactName} onChange={e => setContactName(e.target.value)} placeholder="Dr. Rajat Moona" className="form-control" required />
                </div>
                <div className="form-group">
                  <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748B' }}>Work Email</label>
                  <input type="email" value={contactEmail} onChange={e => setContactEmail(e.target.value)} placeholder="rajat@iitb.ac.in" className="form-control" required />
                </div>
                <div className="form-group">
                  <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748B' }}>Institution Name</label>
                  <input type="text" value={contactInst} onChange={e => setContactInst(e.target.value)} placeholder="IIT Bombay" className="form-control" required />
                </div>
                <div className="form-group">
                  <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748B' }}>Your Message</label>
                  <textarea rows={3} value={contactMsg} onChange={e => setContactMsg(e.target.value)} placeholder="Tell us about your campus blocks..." className="form-control" style={{ resize: 'none', fontFamily: 'inherit' }}></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '13.5px', marginTop: '8px' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer style={{
        marginTop: 'auto',
        backgroundColor: '#0F172A',
        color: '#94A3B8',
        padding: '32px 40px',
        borderTop: '1px solid #1E293B',
        fontSize: '12.5px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span style={{ fontWeight: 800, color: '#FFFFFF' }}>HostelOS AI Platforms Inc.</span>
            <span style={{ marginLeft: '12px', color: '#475569' }}>|</span>
            <span style={{ marginLeft: '12px' }}>FERPA & MEIT Compliant</span>
          </div>
          <div style={{ color: '#475569' }}>
            © 2026 HostelOS AI. All rights reserved. Deployed across Ivy League & national institutes.
          </div>
        </div>
      </footer>
    </div>
  );
};
