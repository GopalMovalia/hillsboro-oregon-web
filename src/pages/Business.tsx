import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Handshake, ArrowRight } from 'lucide-react';

export default function Business() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
      {/* Hero Header */}
      <div style={{
        position: 'relative',
        height: '40vh',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'url(/hillsboro-oregon/business_bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        marginTop: '-1px'
      }}>
        <div style={{
          position: 'absolute', inset: 0, 
          background: 'linear-gradient(to bottom, rgba(15,23,42,0.4) 0%, rgba(15,23,42,0.8) 100%)'
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', paddingTop: '4rem' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
            style={{ color: '#FFF', textShadow: '0 4px 12px rgba(0,0,0,0.5)', marginBottom: '1rem', fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}
          >
            Business Hub
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}
          >
            Start, grow, and thrive in Hillsboro's premier business environment.
          </motion.p>
        </div>
      </div>

      <div className="container" style={{ padding: '6rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {[
            { title: "Start a Business", icon: <Briefcase size={32}/>, desc: "Step-by-step guides for registering, licensing, and opening shop." },
            { title: "Economic Development", icon: <TrendingUp size={32}/>, desc: "Explore incentives, market data, and regional partnerships." },
            { title: "Chamber of Commerce", icon: <Handshake size={32}/>, desc: "Connect with local businesses and networking opportunities." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
              className="glass-panel" style={{ padding: '3rem 2rem', borderTop: '4px solid var(--color-primary)' }}
            >
              <div style={{ color: 'var(--color-primary)', marginBottom: '1.5rem', background: 'var(--color-primary-glow)', display: 'inline-flex', padding: '1rem', borderRadius: '12px' }}>
                {item.icon}
              </div>
              <h3 style={{ marginBottom: '1rem' }}>{item.title}</h3>
              <p style={{ marginBottom: '1.5rem', lineHeight: '1.7' }}>{item.desc}</p>
              <a href="#" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'gap 0.3s' }}>
                Get Started <ArrowRight size={16}/>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
