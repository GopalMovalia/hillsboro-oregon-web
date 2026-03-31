import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, ArrowRight, X } from 'lucide-react';

const Hero = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    setResults([]);
    
    // Simulate AI search delay with contextual responses
    setTimeout(() => {
      setIsSearching(false);
      const q = query.toLowerCase();
      
      if (q.includes('permit') || q.includes('build') || q.includes('construct')) {
         setResults([
           `Here is what I found about Permits:`,
           `✅ Building & Construction Permits Guide`,
           `✅ Start a Commercial Application online`,
           `📞 Permitting Office: 503-681-6153`
         ]);
      } else if (q.includes('park') || q.includes('event') || q.includes('recreation')) {
         setResults([
           `Here is what I found for Parks & Events:`,
           `🌳 Shute Park: Open 6 AM to 10 PM.`,
           `🏀 Register for Spring recreational leagues.`,
           `📍 View the Hillsboro Community Calendar`
         ]);
      } else if (q.includes('job') || q.includes('career') || q.includes('business')) {
         setResults([
           `Looking for local economic or job resources?`,
           `🏢 View current City of Hillsboro open positions`,
           `📈 Explore local Tech & Manufacturing careers`,
           `🤝 Connect with the Chamber of Commerce`
         ]);
      } else if (q.includes('water') || q.includes('bill') || q.includes('pay')) {
         setResults([
           `Need to manage your City utilities?`,
           `💧 Pay your Water Bill online`,
           `🗑️ Garbage & Recycling guidelines`,
           `🛠️ Report a water emergency or outage`
         ]);
      } else {
         setResults([
           `I've analyzed Hillsboro records for "${query}":`,
           `📄 View Top Search Results in Public Records`,
           `🏛️ Submit a question to the City Council`,
           `📞 Need help? Call the Civic Center at 503-681-6100`
         ]);
      }
    }, 1800);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
  };

  return (
    <section 
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Premium Cinematic Background Image */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/hillsboro-oregon/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0
        }}
      />
      
      {/* Dark Subtle Gradient Overlay for legibility while keeping image fully visible */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.4) 70%, rgba(255,255,255,1) 100%)',
          zIndex: 1
        }}
      />
      
      <div className="container w-full" style={{ position: 'relative', zIndex: 10, marginTop: '8rem' }}>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
        >
          {/* Using prominent white text for visibility over the cinematic image */}
          <h1 style={{ marginBottom: '1.5rem', color: '#FFFFFF', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
            Empowering the <br /> <span style={{ color: 'var(--color-primary)' }} className="serif-accent">Future</span> of Civic Life.
          </h1>
          
          <p style={{ fontSize: '1.3rem', margin: '0 auto 3.5rem', maxWidth: '600px', color: '#F0F4F8', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Discover city services, explore thriving local business, and experience the stunning nature of Hillsboro, Oregon.
          </p>

          <form onSubmit={handleSearch} style={{ position: 'relative', maxWidth: '650px', margin: '0 auto' }}>
            <div style={{ position: 'relative' }}>
              <Search 
                size={22} 
                className="ai-search-icon"
              />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything..." 
                className="ai-search-input glass-panel"
              />
              {query && (
                <button 
                  type="button" 
                  onClick={clearSearch}
                  className="ai-clear-btn"
                >
                  <X size={20} />
                </button>
              )}
              <button 
                type="submit"
                className="ai-search-submit"
              >
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Simulated AI Dropdown */}
            <AnimatePresence>
              {(isSearching || results.length > 0) && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '1.5rem',
                    padding: '1.5rem',
                    textAlign: 'left',
                    zIndex: 20
                  }}
                >
                  {isSearching ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-secondary)' }}>
                      <Sparkles className="animate-pulse" size={18} style={{ color: 'var(--color-primary)' }} />
                      <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Analyzing local records...</span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {results.map((res, i) => (
                        <div key={i} style={{ 
                          padding: '1rem', 
                          background: 'rgba(0,0,0,0.03)', 
                          borderRadius: '8px',
                          borderLeft: i === 0 ? '3px solid var(--color-primary)' : 'none',
                          color: 'var(--color-secondary)',
                          fontSize: '0.95rem',
                          fontWeight: 500
                        }}>
                          {res}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
      
      <style>{`
        .ai-search-icon {
          position: absolute;
          left: 1.5rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--color-text-muted);
          transition: var(--transition-smooth);
          z-index: 2;
        }
        .ai-search-input {
          padding: 1.4rem 4rem;
          color: var(--color-secondary);
          font-family: var(--font-sans);
          font-size: 1.15rem;
          width: 100%;
          outline: none;
          background: rgba(255, 255, 255, 0.85);
          box-shadow: var(--shadow-lg);
        }
        .ai-search-input::placeholder {
          color: var(--color-text-muted);
          font-weight: 400;
        }
        .ai-search-input:focus {
          background: #FFFFFF;
          border-color: var(--color-primary-glow);
          box-shadow: 0 0 0 4px var(--color-primary-glow);
        }
        .ai-search-input:focus + .ai-search-icon {
          color: var(--color-primary);
        }
        .ai-clear-btn {
          position: absolute;
          right: 5rem;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--color-text-muted);
          z-index: 2;
        }
        .ai-clear-btn:hover {
          color: var(--color-secondary);
        }
        .ai-search-submit {
          position: absolute;
          right: 0.8rem;
          top: 50%;
          transform: translateY(-50%);
          background: var(--color-secondary);
          color: #FFFFFF;
          border: none;
          border-radius: 50%;
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
          box-shadow: var(--shadow-md);
          z-index: 2;
        }
        .ai-search-submit:hover {
          transform: translateY(-50%) scale(1.05);
          background: var(--color-primary);
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
