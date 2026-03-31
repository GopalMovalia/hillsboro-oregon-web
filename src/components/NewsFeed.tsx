import { Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const NewsFeed = () => {
  const navigate = useNavigate();

  const newsItems = [
    {
      id: 1,
      title: 'State of the City Address Announced',
      date: 'Mar 15, 2026',
      category: 'News & Announcements',
      excerpt: 'Join the Mayor and City Council for the annual State of the City address discussing infrastructure, growth, and upcoming initiatives.',
      imageUrl: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      title: 'New High-Speed HiLight Fiber Expands',
      date: 'Mar 12, 2026',
      category: 'Services',
      excerpt: 'The City of Hillsboro is expanding its municipal broadband service to the southern districts, offering affordable high-speed internet.',
      imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      title: 'Spring Recreation Registration Opens',
      date: 'Mar 10, 2026',
      category: 'Parks & Recreation',
      excerpt: 'Get ready for spring! Registration for youth sports, adult leagues, and community center classes is now open.',
      imageUrl: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section className="section bg-light" style={{ padding: '4rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 className="serif-accent" style={{ marginBottom: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block', borderBottom: '2px solid var(--color-primary)' }}>City News</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>Latest announcements and updates from the City of Hillsboro.</p>
          </div>
          <button 
            onClick={() => navigate('/community')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 600, background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem' }}
          >
            All News <ArrowRight size={18} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {newsItems.map((item, i) => (
            <motion.div 
              key={item.id}
              onClick={() => navigate('/community')}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-panel"
              style={{ padding: 0, borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
              onMouseOver={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1.05)';
              }}
              onMouseOut={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1)';
              }}
            >
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                />
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-primary)' }}>
                    {item.category}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-muted)' }}>
                    <Calendar size={14} /> {item.date}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-secondary)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--color-text-main)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {item.excerpt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsFeed;
