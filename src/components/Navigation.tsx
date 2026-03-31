import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Landmark } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isIWantToOpen, setIsIWantToOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check initial position too
    setIsScrolled(window.scrollY > 40);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path ? 'active-link' : '';

  const textColor = 'var(--color-secondary)';
  const logoColor = 'var(--color-primary)';
  const ghostColor = 'var(--color-secondary)';

  return (
    <nav 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        background: isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: isScrolled ? '1px solid var(--border-color)' : '1px solid rgba(255, 255, 255, 0.5)'
      }}
    >
      {/* Official Government Utility Bar */}
      <div 
        style={{
          background: 'var(--color-secondary)',
          color: '#ffffff',
          height: isScrolled ? '0px' : '36px',
          overflow: 'hidden',
          transition: 'height 0.3s ease',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'flex-end', gap: '1.5rem', fontSize: '0.8rem', fontWeight: 600 }}>
          <Link to="/services" className="top-link">Translate / Español</Link>
          <Link to="/government" className="top-link">Departments</Link>
          <Link to="/services" className="top-link">A-Z Index</Link>
          <Link to="/community" className="top-link">Contact Us</Link>
          <Link to="/business" className="top-link">Jobs</Link>
        </div>
      </div>
      
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: isScrolled ? '1rem 1.5rem' : '1.25rem 1.5rem', transition: 'padding 0.3s ease' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <Landmark size={28} color={logoColor} style={{ transition: 'color 0.4s' }} />
          <span style={{ 
            fontFamily: 'var(--font-sans)', 
            fontWeight: 800, 
            fontSize: '1.4rem',
            color: textColor,
            letterSpacing: '-0.03em',
            transition: 'color 0.4s'
          }}>
            Hillsboro<span style={{color: logoColor}}>.org</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'none' }} className="desktop-menu">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Link to="/government" className={`nav-link ${isActive('/government')}`} style={{ '--nav-text': ghostColor, '--nav-hover': textColor } as any}>Government</Link>
            <Link to="/services" className={`nav-link ${isActive('/services')}`} style={{ '--nav-text': ghostColor, '--nav-hover': textColor } as any}>Services</Link>
            <Link to="/community" className={`nav-link ${isActive('/community')}`} style={{ '--nav-text': ghostColor, '--nav-hover': textColor } as any}>Community</Link>
            <Link to="/business" className={`nav-link ${isActive('/business')}`} style={{ '--nav-text': ghostColor, '--nav-hover': textColor } as any}>Business</Link>
            <Link to="/parks" className={`nav-link ${isActive('/parks')}`} style={{ '--nav-text': ghostColor, '--nav-hover': textColor } as any}>Parks & Rec</Link>
            <Link to="/library" className={`nav-link ${isActive('/library')}`} style={{ '--nav-text': ghostColor, '--nav-hover': textColor } as any}>Library</Link>
            <Link to="/news" className={`nav-link ${isActive('/news')}`} style={{ '--nav-text': ghostColor, '--nav-hover': textColor } as any}>News</Link>
            
            <div style={{ position: 'relative' }}>
              <button 
                className="btn btn-primary" 
                style={{ marginLeft: '1rem' }}
                onClick={() => setIsIWantToOpen(!isIWantToOpen)}
              >
                I want to...
              </button>
              
              <AnimatePresence>
                {isIWantToOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '1rem',
                      background: '#FFFFFF',
                      borderRadius: '16px',
                      boxShadow: 'var(--shadow-lg)',
                      padding: '1rem',
                      width: '260px',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.2rem',
                    }}
                  >
                    <Link to="/services" className="dropdown-item" onClick={() => setIsIWantToOpen(false)}>Pay Utility Bill</Link>
                    <Link to="/services" className="dropdown-item" onClick={() => setIsIWantToOpen(false)}>Report an Issue</Link>
                    <Link to="/government" className="dropdown-item" onClick={() => setIsIWantToOpen(false)}>View City Agendas</Link>
                    <Link to="/community" className="dropdown-item" onClick={() => setIsIWantToOpen(false)}>Find a Park</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: 'transparent', border: 'none', color: textColor, cursor: 'pointer' }}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: 'hidden', background: '#FFFFFF', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', zIndex: 40 }}
          >
            <div className="container" style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', gap: '1.25rem' }}>
              <Link to="/government" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem' }}>Government</Link>
              <Link to="/services" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem' }}>Services</Link>
              <Link to="/community" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem' }}>Community</Link>
              <Link to="/business" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem' }}>Business</Link>
              <Link to="/parks" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem' }}>Parks & Rec</Link>
              <Link to="/library" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem' }}>Library</Link>
              <Link to="/news" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem' }}>News</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 900px) {
          .desktop-menu { display: block !important; }
          .mobile-toggle { display: none !important; }
        }
        .nav-link {
          color: var(--nav-text);
          text-decoration: none;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 0.5rem 0;
          position: relative;
          transition: color 0.4s;
        }
        .nav-link:hover, .active-link {
          color: var(--nav-hover);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2.5px;
          background: var(--nav-hover);
          transition: var(--transition-smooth);
          opacity: 0;
        }
        .nav-link:hover::after, .active-link::after {
          width: 100%;
          opacity: 1;
        }
        .dropdown-item {
          padding: 0.75rem 1rem;
          color: var(--color-secondary);
          text-decoration: none;
          font-weight: 600;
          border-radius: 8px;
          transition: background 0.2s, color 0.2s;
        }
        .dropdown-item:hover {
          background: var(--color-surface-hover);
          color: var(--color-primary);
        }
        .top-link {
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          transition: var(--transition-smooth);
        }
        .top-link:hover {
          color: #ffffff;
        }
      `}</style>
    </nav>
  );
};

export default Navigation;
