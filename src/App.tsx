import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, Mouse } from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolio';
import {
  prefersReducedMotion,
  usePortfolioAnimations,
} from './hooks/usePortfolioAnimations';
import { GitHubIcon, LinkedInIcon } from './components/Icons';
import { LanyardBadge } from './components/LanyardBadge';
import { Navbar } from './components/Navbar';
import { ProjectDetail } from './components/ProjectDetail';
import {
  AboutSection,
  CertificatesSection,
  ContactSection,
  EducationSection,
  Footer,
  Magnetic,
  PageLoader,
  ProjectCursor,
  ProjectsSection,
  SkillsSection,
  ToolkitSection,
} from './components/Sections';

function PortfolioHome({
  navigate,
  entranceDelay,
}: {
  navigate: (to: string) => void;
  entranceDelay: number;
}) {
  const { profile, pages, copy } = PORTFOLIO_DATA;
  const scopeRef = useRef<HTMLDivElement>(null);

  usePortfolioAnimations(scopeRef, entranceDelay);

  return (
    <div ref={scopeRef} className="portfolio">
      <div className="scroll-progress" aria-hidden="true">
        <span data-scroll-progress />
      </div>

      <ProjectCursor label={copy.projectView} />

      <main>
        <section className="hero" id="home">
          <div className="hero-stars" aria-hidden="true" />
          <div className="hero-orbit" aria-hidden="true" />

          <div className="container hero-layout">
            <div className="hero-words">
              <div className="hero-eyebrow hero-line">
                <span>
                  <span className="tiny-cross">+</span> {pages.heroEyebrow}
                </span>
              </div>

              <h1>
                <span className="hero-line hero-greeting">
                  <span>
                    {pages.heroGreeting}{' '}
                    <strong>
                      {profile.firstName}
                      <span className="hero-name-dot">.</span>
                    </strong>
                  </span>
                </span>
                <span className="hero-line">
                  <span>{pages.heroLineOne}</span>
                </span>
                <span className="hero-line">
                  <span className="hero-last-line">{pages.heroLineTwo}</span>
                </span>
              </h1>

              <p className="hero-copy">{profile.intro}</p>

              <div className="hero-actions">
                <Magnetic>
                  <a className="button primary" href="#projects">
                    {copy.heroExplore} <ArrowUpRight size={17} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="button secondary" href="#contact">
                    {copy.heroContact} <ArrowRight size={16} />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>

          <LanyardBadge />

          <div className="container hero-bottom">
            <div className="hero-socials">
              <span>{copy.findMe}</span>
              <a
                href={profile.github}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={profile.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>

            <a href="#about" className="scroll-indicator">
              <Mouse size={17} />
              <span>{copy.scrollLabel}</span>
              <ArrowDown size={14} />
            </a>

            <span className="hero-location">
              {copy.heroLocationLabel} {profile.location.toUpperCase()}.
            </span>
          </div>
        </section>

        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ToolkitSection />
        <CertificatesSection />
        <ProjectsSection navigate={navigate} />
        <ContactSection />
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

const getRoutePath = () => {
  const path = window.location.pathname.replace(BASE_PATH, '') || '/';
  return path.startsWith('/') ? path : `/${path}`;
};

export default function App() {
  const [route, setRoute] = useState(getRoutePath);
  const [loading, setLoading] = useState(true);
  const transitionRef = useRef<HTMLDivElement>(null);
  const transitioningRef = useRef(false);
  const entranceDelayRef = useRef(0.55);

  useEffect(() => {
    document.title = `${PORTFOLIO_DATA.profile.name} | ${PORTFOLIO_DATA.profile.role}`;

    const onPopState = () => {
      entranceDelayRef.current = 0;
      setRoute(getRoutePath());
      window.setTimeout(() => {
        const target = window.location.hash
          ? document.getElementById(window.location.hash.slice(1))
          : null;
        if (target) {
          target.scrollIntoView({ behavior: 'instant' });
        } else {
          window.scrollTo(0, 0);
        }
      }, 80);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string) => {
      if (transitioningRef.current) return;

      const url = new URL(to, window.location.origin);
      const nextUrl = url.pathname.startsWith(BASE_PATH)
        ? url.pathname
        : `${BASE_PATH}${url.pathname === '/' ? '' : url.pathname}`;

      if (getRoutePath() === url.pathname || (url.pathname === '/' && route === '/')) {
        if (url.hash) {
          document.querySelector(url.hash)?.scrollIntoView({
            behavior: prefersReducedMotion() ? 'instant' : 'smooth',
          });
        } else {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion() ? 'instant' : 'smooth',
          });
        }
        return;
      }

      const commit = () => {
        entranceDelayRef.current = 0;
        window.history.pushState({}, '', `${nextUrl}${url.hash}`);
        setRoute(url.pathname.replace(BASE_PATH, '') || '/');
        window.scrollTo(0, 0);
        if (url.hash) {
          window.setTimeout(() => {
            document
              .getElementById(url.hash.slice(1))
              ?.scrollIntoView({ behavior: 'instant' });
          }, 100);
        }
      };

      if (prefersReducedMotion() || !transitionRef.current) {
        commit();
        return;
      }

      transitioningRef.current = true;
      gsap
        .timeline({
          onComplete: () => {
            transitioningRef.current = false;
          },
        })
        .set(transitionRef.current, { yPercent: 100 })
        .to(transitionRef.current, {
          yPercent: 0,
          duration: 0.45,
          ease: 'power4.inOut',
        })
        .call(commit)
        .to(transitionRef.current, {
          yPercent: -100,
          duration: 0.55,
          ease: 'power4.inOut',
          delay: 0.04,
        })
        .set(transitionRef.current, { yPercent: 100 });
    },
    [route]
  );

  const projectSlug = route.startsWith('/projects/')
    ? route.slice(10).replace(/\/$/, '')
    : '';
  const activeProject = PORTFOLIO_DATA.projects.find(
    (item) => item.slug === projectSlug
  );

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar isHome={route === '/'} navigate={navigate} />

      <div id="main-content" tabIndex={-1}>
        {route === '/' ? (
          <PortfolioHome
            navigate={navigate}
            entranceDelay={entranceDelayRef.current}
          />
        ) : activeProject ? (
          <ProjectDetail
            key={activeProject.id}
            project={activeProject}
            navigate={navigate}
          />
        ) : (
          <main className="not-found">
            <span className="eyebrow">404 / A SMALL DETOUR</span>
            <h1>
              Nothing here.
              <br />
              Plenty to explore.
            </h1>
            <a
              className="button primary"
              href={`${BASE_PATH}/`}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
            >
              Back to home
            </a>
          </main>
        )}
      </div>

      {loading && (
        <PageLoader
          brand={PORTFOLIO_DATA.profile.brand}
          caption={PORTFOLIO_DATA.copy.loadingCaption}
          onComplete={() => setLoading(false)}
        />
      )}

      <div className="page-transition-shell" aria-hidden="true">
        <div ref={transitionRef} className="page-transition">
          <span>{PORTFOLIO_DATA.profile.brand}.</span>
        </div>
      </div>
    </>
  );
}
