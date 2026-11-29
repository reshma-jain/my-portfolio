import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { getProfile } from '../content/loadContent';
import { ThemeToggle } from './ThemeToggle';

const navItems = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Selected work' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const profile = getProfile();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" to="/" aria-label={`${profile.name}, home`}>
          <span className="wordmark-mark">R<span>.</span></span>
          <span className="wordmark-name">Reshma Jain</span>
        </Link>
        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <Link className="nav-resume" to="/resume" onClick={() => setMenuOpen(false)}>
            Resume <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const profile = getProfile();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link className="footer-name" to="/">{profile.name}<span>.</span></Link>
          <p>Designing clear experiences for complex products.</p>
        </div>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          <Link to="/contact">Get in touch <ArrowUpRight size={14} /></Link>
        </div>
        <small>© {new Date().getFullYear()} {profile.name}</small>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
