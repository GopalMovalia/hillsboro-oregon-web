import { motion } from 'framer-motion';
import { TreePine, BookOpen, HeartPulse, ArrowRight } from 'lucide-react';

export default function Community() {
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
        backgroundImage: 'url(/hillsboro-oregon/community_bg.png)',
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
            Our Community
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}
          >
            Explore Hillsboro's vibrant parks, libraries, and events that bring us together.
          </motion.p>
        </div>
      </div>

      <div className="container" style={{ padding: '6rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {[
            { title: "Parks & Trails", icon: <TreePine size={32}/>, desc: "Find a park near you, book a picnic shelter, and explore local trails." },
            { title: "Public Library", icon: <BookOpen size={32}/>, desc: "Access thousands of books, digital resources, and educational events." },
            { title: "Health & Wellness", icon: <HeartPulse size={32}/>, desc: "Discover recreation centers and programs for all ages." }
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
                Explore Now <ArrowRight size={16}/>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
