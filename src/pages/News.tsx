import { motion } from 'framer-motion';
import { Newspaper, Rss, ArrowRight, Calendar } from 'lucide-react';

const News = () => {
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
    },
    {
      id: 4,
      title: 'Downtown Hillsboro Revitalization Project Begins',
      date: 'Mar 5, 2026',
      category: 'Community',
      excerpt: 'Construction crews have begun phase one of the downtown streetscape upgrades, expected to enhance walkability and local business traffic.',
      imageUrl: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 5,
      title: 'City Council Approves New Environmental Goals',
      date: 'Feb 28, 2026',
      category: 'Government',
      excerpt: 'Hillsboro is taking progressive steps toward sustainability with a new initiative aimed at achieving 100% renewable energy for city operations by 2030.',
      imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 6,
      title: 'Annual Cultural Festival Expects Record Turnout',
      date: 'Feb 20, 2026',
      category: 'Events',
      excerpt: 'Celebrate diversity and art at the upcoming Hillsboro Cultural Festival, featuring local artisans, food vendors, and spectacular live performances.',
      imageUrl: 'https://images.unsplash.com/photo-1533174000273-fa00445a5573?auto=format&fit=crop&q=80&w=800'
    }
  ];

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
            src="/hillsboro-oregon/hillsboro_news_bg.png" 
            alt="Hillsboro Newsroom Aerial" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,37,64,0.5) 0%, rgba(10,37,64,0.85) 100%)' }}></div>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', color: '#B3E5FC', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <Newspaper size={20} />
              <span>Official Newsroom</span>
            </div>
            <h1 className="serif-accent" style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: 1.1, textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              City of Hillsboro <span style={{ color: 'var(--color-primary)' }}>News</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.9)', textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
              Stay updated on the latest announcements, events, press releases, and infrastructure updates directly from the civic center.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section bg-light" style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
            {newsItems.map((item, i) => (
              <motion.div 
                key={item.id}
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
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-secondary)' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--color-text-main)', fontSize: '1rem', lineHeight: 1.6, flex: 1 }}>
                    {item.excerpt}
                  </p>
                  
                  <div style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginTop: '1.5rem' }}>
                    Read Full Story <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
            <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem' }}>
              <Rss size={18} /> Subscribe to News Feed
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
