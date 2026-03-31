import { motion } from 'framer-motion';
import { Leaf, Map, Building, FileText, Coffee, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const links = [
  { title: "Parks & Recreation", icon: <Leaf size={24} />, desc: "Find trails, facilities and local activities.", path: "/community" },
  { title: "City Government", icon: <Building size={24} />, desc: "Agendas, city council, and local departments.", path: "/government" },
  { title: "Public Works", icon: <Map size={24} />, desc: "Traffic, streets, water, and infrastructure.", path: "/services" },
  { title: "Permits & Licenses", icon: <FileText size={24} />, desc: "Apply or renew online with ease.", path: "/services" },
  { title: "Community Events", icon: <Coffee size={24} />, desc: "Festivals, gatherings, and celebrations.", path: "/community" },
  { title: "Business Hub", icon: <Users size={24} />, desc: "Resources for entrepreneurs and local shops.", path: "/business" }
];

const QuickLinks = () => {
  const navigate = useNavigate();

  return (
    <section 
      id="services" 
      style={{ padding: '6rem 0' }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Instant Access to <span className="text-gradient">Hillsboro</span></h2>
          <p style={{ margin: '0 auto', maxWidth: '600px' }}>
            We've streamlined the most requested civic services so you can spend less time searching and more time doing what you love in Oregon.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {links.map((link, idx) => (
            <motion.div 
              key={idx}
              onClick={() => navigate(link.path)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-panel"
              style={{ padding: '2rem', cursor: 'pointer', transition: 'transform 0.3s ease, background 0.3s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-surface-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-surface)'}
            >
              <div style={{ 
                width: 50, 
                height: 50, 
                borderRadius: '12px',
                background: 'var(--color-primary-glow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-primary)',
                marginBottom: '1.5rem',
              }}>
                {link.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{link.title}</h3>
              <p style={{ fontSize: '0.95rem' }}>{link.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
