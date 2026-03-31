import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import QuickLinks from './components/QuickLinks';
import NewsFeed from './components/NewsFeed';
import Government from './pages/Government';
import Services from './pages/Services';
import Community from './pages/Community';
import Business from './pages/Business';
import Library from './pages/Library';
import News from './pages/News';
import Parks from './pages/Parks';
import './index.css';

function Home() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <NewsFeed />
    </>
  );
}

function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navigation />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <footer style={{ 
        padding: '4rem 2rem 2rem', 
        background: 'var(--color-secondary)', 
        color: '#FFFFFF'
      }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
          <div>
            <h4 style={{ color: '#FFFFFF', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1.4rem', fontFamily: 'var(--font-serif)' }}>Hillsboro, OR</h4>
            <p style={{ lineHeight: 1.6 }}>150 E Main Street<br />Hillsboro, OR 97123</p>
            <p style={{ marginTop: '0.75rem' }}>Phone: 503-681-6100</p>
            <p>Mon - Fri, 8 am to 5 pm</p>
          </div>
          <div>
            <h4 style={{ color: '#FFFFFF', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1.1rem' }}>Government</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>City Council</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Departments</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Jobs & Careers</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Staff Directory</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#FFFFFF', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1.1rem' }}>Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Utility Billing</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Apply for a Permit</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Report an Issue</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>HiLight Internet</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#FFFFFF', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1.1rem' }}>Connect</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>News & Announcements</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>City Calendar</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Subscribe to E-News</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Public Records</a></li>
            </ul>
          </div>
        </div>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
          <p>© 2026 City of Hillsboro, Oregon. All Rights Reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Terms of Use</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router basename="/hillsboro-oregon/">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/government" element={<Government />} />
          <Route path="/services" element={<Services />} />
          <Route path="/community" element={<Community />} />
          <Route path="/business" element={<Business />} />
          <Route path="/library" element={<Library />} />
          <Route path="/news" element={<News />} />
          <Route path="/parks" element={<Parks />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
