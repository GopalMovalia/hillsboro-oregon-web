import { motion } from 'framer-motion';
import { TreePine, MapPin, Tent, ArrowRight } from 'lucide-react';

const Parks = () => {
  return (
    <div className="page-transition">
      <section 
        style={{
          padding: '8rem 0 4rem',
          background: 'linear-gradient(180deg, var(--color-surface) 0%, rgba(255,255,255,1) 100%)',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-surface-hover)', padding: '0.5rem 1rem', borderRadius: '50px', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '1.5rem' }}>
              <TreePine size={18} />
              <span>Parks & Recreation</span>
            </div>
            <h1 className="serif-accent" style={{ marginBottom: '1.5rem', fontSize: '3rem' }}>
              Get <span style={{ color: 'var(--color-primary)' }}>Outdoors</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--color-text-main)', marginBottom: '2rem' }}>
              Discover over 30 parks, hundreds of acres of open spaces, aquatic centers, and recreational programs spanning the beautiful City of Hillsboro.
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
              <TreePine size={32} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.3rem' }}>Find a Park or Trail</h3>
              <p style={{ color: 'var(--color-text-main)', flex: 1 }}>Explore map layers, specific trail amenities, pavilions, and sports fields near you.</p>
              <div style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                View Park Maps <ArrowRight size={16} />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
            >
              <Tent size={32} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.3rem' }}>Recreation & Classes</h3>
              <p style={{ color: 'var(--color-text-main)', flex: 1 }}>Browse our seasonal catalog for youth sports, community wellness, and arts programs.</p>
              <div style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Register Online <ArrowRight size={16} />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
            >
              <MapPin size={32} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.3rem' }}>Facility Rentals</h3>
              <p style={{ color: 'var(--color-text-main)', flex: 1 }}>Host your next event, wedding, or picnic at one of our premium parks or community centers.</p>
              <div style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Rental Guidelines <ArrowRight size={16} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 0', background: 'var(--color-secondary)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div style={{ color: 'white' }}>
              <h2 className="serif-accent" style={{ color: 'white', marginBottom: '1.5rem', fontSize: '2.5rem' }}>Shute Park <span style={{ color: 'var(--color-primary)' }}>Aquatic Center</span></h2>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Our flagship recreation facility features three pools, a spa, an extensive cardiovascular weight-training area, and group fitness classes. 
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem', color: 'rgba(255,255,255,0.9)' }}>
                <li>✓ Lap Swims & Open Swim Time</li>
                <li>✓ Water Aerobics</li>
                <li>✓ Youth Swimming Lessons</li>
              </ul>
              <button className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                View Pool Schedules
              </button>
            </div>
            <div style={{ borderRadius: '12px', overflow: 'hidden', height: '400px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
              <img 
                src="https://images.unsplash.com/photo-1576085898323-218337e3e43c?auto=format&fit=crop&q=80&w=800" 
                alt="Indoor swimming pool" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Parks;
