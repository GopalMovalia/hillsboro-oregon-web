import { motion } from 'framer-motion';
import { BookOpen, Search, Users, Calendar, ArrowRight } from 'lucide-react';

const Library = () => {
  return (
    <div className="page-transition">
      <section 
        style={{
          position: 'relative',
          padding: '12rem 0 8rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textAlign: 'center',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img 
            src="/hillsboro-oregon/hillsboro_library_bg.png" 
            alt="Hillsboro Library" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,37,64,0.5) 0%, rgba(10,37,64,0.85) 100%)' }}></div>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '0.5rem 1rem', borderRadius: '50px', color: '#fff', fontWeight: 600, marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.2)' }}>
              <BookOpen size={18} />
              <span>Hillsboro Public Library</span>
            </div>
            <h1 className="serif-accent" style={{ marginBottom: '1.5rem', fontSize: '4rem', color: 'white', textShadow: '0 2px 10px rgba(0,0,0,0.3)', lineHeight: 1.1 }}>
              A Place for <span style={{ color: 'var(--color-primary)' }}>Everyone</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.9)', marginBottom: '2rem', textShadow: '0 1px 4px rgba(0,0,0,0.3)', lineHeight: 1.6 }}>
              Explore millions of items, connect with your community, and discover endless opportunities for learning and growth at our Brookwood and Shute Park locations.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section bg-light" style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
            >
              <Search size={32} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.3rem' }}>Search Catalog</h3>
              <p style={{ color: 'var(--color-text-main)', flex: 1 }}>Browse books, eBooks, audiobooks, movies, and more available for checkout.</p>
              <div style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Browse Now <ArrowRight size={16} />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
            >
              <Calendar size={32} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.3rem' }}>Events & Classes</h3>
              <p style={{ color: 'var(--color-text-main)', flex: 1 }}>Join storytimes, tech help sessions, book clubs, and cultural events.</p>
              <div style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                View Calendar <ArrowRight size={16} />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
            >
              <Users size={32} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.3rem' }}>Library of Things</h3>
              <p style={{ color: 'var(--color-text-main)', flex: 1 }}>Check out tools, electronics, board games, and baking pans with your library card.</p>
              <div style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Explore Items <ArrowRight size={16} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 0', background: 'var(--color-secondary)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="serif-accent" style={{ color: 'white', marginBottom: '1.5rem' }}>Get Your Library Card Today</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 2rem', fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)' }}>
            Free for all residents of Washington County. Your card unlocks thousands of digital and physical resources instantly.
          </p>
          <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            Apply Online
          </button>
        </div>
      </section>
    </div>
  );
};

export default Library;
