import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { prefersReducedMotion } from '../hooks/usePortfolioAnimations';

const NAV_ITEMS = [
  { id: 'home', label: PORTFOLIO_DATA.copy.navHome },
  { id: 'about', label: PORTFOLIO_DATA.copy.navAbout },
  { id: 'education', label: PORTFOLIO_DATA.copy.navEducation },
  { id: 'certificates', label: PORTFOLIO_DATA.copy.navCertificates },
  { id: 'projects', label: PORTFOLIO_DATA.copy.navProjects },
  { id: 'contact', label: PORTFOLIO_DATA.copy.navContact },
];

interface NavbarProps {
  isHome: boolean;
  navigate: (to: string) => void;
}

export function Navbar({ isHome, navigate }: NavbarProps) {
  const { profile, copy } = PORTFOLIO_DATA;
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!isHome) {
      setActiveId('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-15% 0px -55% 0px' }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.documentElement.dataset.theme = lightTheme ? 'light' : 'dark';
    return () => {
      document.documentElement.dataset.theme = 'dark';
    };
  }, [lightTheme]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen) {
      if (!dialog.open) dialog.showModal();
      const prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          '.mobile-menu-link',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.065, duration: 0.6, ease: 'power3.out' }
        );
      }
      return () => {
        document.documentElement.style.overflow = prevOverflow;
      };
    }

    if (dialog.open) dialog.close();
  }, [menuOpen]);

  const getHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMenuOpen(false);
    if (!isHome) {
      e.preventDefault();
      navigate(`/#${id}`);
    }
  };

  return (
    <>
      <header className="site-header">
        <a
          href="#home"
          className="wordmark"
          aria-label={`${profile.name} — ${profile.role}`}
          title={`${profile.name} | ${profile.role}`}
          onClick={(e) => {
            if (!isHome) {
              e.preventDefault();
              navigate('/');
            }
          }}
        >
          {profile.brand}
          <span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
              href={getHref(item.id)}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              <span>{item.label}</span>
              {activeId === item.id && <span className="nav-dot" />}
            </a>
          ))}

          <span className="nav-divider" />

          <button
            type="button"
            className="theme-button"
            onClick={() => setLightTheme((prev) => !prev)}
            aria-label={lightTheme ? 'Switch to dark theme' : 'Switch to light theme'}
            title={lightTheme ? 'Dark mode' : 'Light mode'}
          >
            {lightTheme ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </nav>

        <a
          href={getHref('contact')}
          className="header-contact"
          onClick={(e) => handleNavClick(e, 'contact')}
        >
          {copy.heroContact} <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="mobile-menu-toggle icon-button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={22} />
        </button>
      </header>

      <dialog
        ref={dialogRef}
        className="mobile-menu"
        onCancel={(e) => {
          e.preventDefault();
          setMenuOpen(false);
        }}
        data-lenis-prevent
      >
        <div className="mobile-menu-top">
          <a
            className="wordmark"
            href="#home"
            onClick={(e) => {
              setMenuOpen(false);
              if (!isHome) {
                e.preventDefault();
                navigate('/');
              }
            }}
          >
            {profile.brand}
            <span>.</span>
          </a>

          <button
            type="button"
            className="icon-button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              className="mobile-menu-link"
              href={getHref(item.id)}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              <span>0{idx + 1}</span>
              {item.label}
              <ArrowUpRight size={32} />
            </a>
          ))}
        </nav>

        <a className="mobile-menu-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <button
          type="button"
          className="text-button"
          onClick={() => setLightTheme((prev) => !prev)}
        >
          {lightTheme ? <Moon size={17} /> : <Sun size={17} />}{' '}
          {lightTheme ? 'Switch to dark' : 'Switch to light'}
        </button>
      </dialog>
    </>
  );
}
