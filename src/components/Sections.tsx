import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Check,
  ChevronDown,
  CodeXml,
  Database,
  GraduationCap,
  Layers,
  LoaderCircle,
  Mail,
  MapPin,
  Minus,
  Plus,
  Send,
  Terminal,
  X,
} from 'lucide-react';
import {
  CertificateItem,
  PORTFOLIO_DATA,
  ProjectItem,
} from '../data/portfolio';
import { prefersReducedMotion } from '../hooks/usePortfolioAnimations';
import { GitHubIcon, LinkedInIcon, ToolkitIcon } from './Icons';

export function Magnetic({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion() || !ref.current) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - rect.left - rect.width / 2) * 0.13,
      y: (e.clientY - rect.top - rect.height / 2) * 0.2,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        if (!ref.current) return;
        gsap.to(ref.current, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.45)',
        });
      }}
    >
      {children}
    </span>
  );
}

export function SplitLines({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`reveal-lines ${className}`} data-line-reveal>
      {text.split('\n').map((line, index) => (
        <span key={index} className="line-mask">
          <span className="line-inner">{line}</span>
        </span>
      ))}
    </span>
  );
}

export function SignatureMark({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const clipId = `signature-${useId().replace(/:/g, '')}`;
  if (!text) return null;

  return (
    <span
      className={`signature-mark ${className}`}
      data-signature
      aria-label={`Signature ${text}`}
    >
      <svg viewBox="0 0 240 78" role="img" aria-label={text}>
        <defs>
          <clipPath id={clipId}>
            <rect
              className="signature-ink-mask"
              x="0"
              y="0"
              width="240"
              height="78"
            />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <text
            x="14"
            y="47"
            textLength={Math.min(205, Math.max(85, text.length * 14))}
            lengthAdjust="spacingAndGlyphs"
          >
            {text}
          </text>
        </g>
        <path
          className="signature-flourish"
          pathLength={1}
          d="M 13 58 C 70 49 132 55 213 50 C 228 48 209 60 189 64 M 171 36 C 191 30 199 39 184 49"
        />
      </svg>
    </span>
  );
}

export function ProjectCursor({ label = 'VIEW PROJECT' }: { label?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (
      !ref.current ||
      prefersReducedMotion() ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }

    const cursor = ref.current;
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const onCard =
        Boolean(target?.closest('[data-project-cursor]')) &&
        !target?.closest('[data-no-project-cursor]');
      gsap.to(cursor, {
        scale: onCard ? 1 : 0,
        duration: 0.25,
        ease: 'power3.out',
      });
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      gsap.killTweensOf(cursor);
    };
  }, []);

  return (
    <div ref={ref} className="project-cursor" aria-hidden="true">
      <ArrowUpRight size={25} />
      <span>{label}</span>
    </div>
  );
}

export function PageLoader({
  brand,
  caption,
  onComplete,
}: {
  brand: string;
  caption: string;
  onComplete: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      onCompleteRef.current();
      return;
    }

    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: () => onCompleteRef.current() })
        .from('.loader-brand', {
          opacity: 0,
          y: 15,
          duration: 0.35,
          ease: 'power3.out',
        })
        .fromTo(
          '.loader-progress span',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: 'power2.inOut' },
          0.1
        )
        .to(
          ref.current,
          {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.8,
            ease: 'power4.inOut',
          },
          0.65
        );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div className="page-loader" ref={ref} aria-label="Loading portfolio">
      <div className="loader-brand">
        {brand}
        <span>.</span>
      </div>
      <div className="loader-progress">
        <span />
      </div>
      <span className="loader-caption">{caption}</span>
    </div>
  );
}

export function Modal({
  children,
  onClose,
  title,
  className = '',
}: {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      className={`modal ${className}`}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-lenis-prevent
    >
      <div className="modal-inner">
        <button
          type="button"
          className="icon-button modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>,
    document.body
  );
}

export function AboutSection() {
  const { profile, pages, copy } = PORTFOLIO_DATA;

  return (
    <section className="about-section section" id="about">
      <div className="container">
        <div className="section-heading centered" data-reveal>
          <span className="eyebrow">
            <span className="section-index">01 /</span> {copy.aboutEyebrow}
          </span>
          <h2>{pages.aboutTitle}</h2>
        </div>

        <div className="about-layout">
          <div className="about-intro">
            <span className="small-greeting" data-reveal>
              {copy.aboutSmallGreeting}
            </span>
            <h3>
              <SplitLines text={pages.aboutHeadline} />
            </h3>
            <a
              href="#contact"
              className="text-button animated-link"
              data-reveal
            >
              {copy.aboutMeet} <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="about-portrait" data-image-reveal>
            <div className="morph-portrait">
              <img
                className="portrait-original"
                data-parallax
                src={profile.portrait}
                alt={`${profile.name}, ${profile.role}`}
                width={720}
                height={1080}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <SignatureMark text={pages.signatureText} />
            </div>
            <span className="portrait-corner tl" />
            <span className="portrait-corner br" />
          </div>

          <div className="about-description">
            <p data-reveal>{profile.about}</p>
            <p data-reveal>{profile.aboutMore}</p>
            <div className="about-signature" data-reveal>
              <span className="about-signature-first">{profile.firstName}</span>
              <SignatureMark text="Mostafa" />
              <ArrowUpRight size={27} strokeWidth={1} />
            </div>
          </div>
        </div>

        <div className="about-bottom" data-reveal>
          <span>
            <span className="status-dot" />
            {copy.aboutLearning}
          </span>
          <a className="animated-link" href="#skills">
            {copy.aboutToolkit} <ChevronDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  const { education, pages, copy } = PORTFOLIO_DATA;

  return (
    <section className="education-section section" id="education">
      <div className="container education-layout">
        <div className="journey-intro">
          <span className="eyebrow" data-reveal>
            <span className="section-index">01.1 /</span> {copy.educationEyebrow}
          </span>
          <h2>
            <SplitLines text={pages.educationTitle} />
          </h2>
          <p data-reveal>{pages.educationDescription}</p>
          <GraduationCap
            className="journey-emblem"
            size={40}
            strokeWidth={1}
            data-reveal
            aria-hidden="true"
          />
        </div>

        <div className="education-timeline">
          <div className="education-line" aria-hidden="true">
            <span />
          </div>

          {education.map((entry, idx) => (
            <article className="education-entry" key={entry.id} data-reveal>
              <span className="education-node" aria-hidden="true" />
              <div className="education-entry-top">
                <span className="education-period">{entry.period}</span>
                <span className="education-step">0{idx + 1}</span>
              </div>

              <div className="education-school-row">
                <div className="education-school-mark">
                  <GraduationCap size={25} strokeWidth={1.3} />
                </div>
                <div>
                  <h3>{entry.school}</h3>
                  <span className="education-degree">{entry.degree}</span>
                </div>
              </div>

              <p>{entry.description}</p>
              <span className="education-location">
                <MapPin size={11} />
                {entry.location}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const { skills, pages, copy } = PORTFOLIO_DATA;
  const [expandedId, setExpandedId] = useState<string | null>(
    skills[0]?.id ?? null
  );

  const skillIcons = [
    Database,
    BrainCircuit,
    BarChart3,
    CodeXml,
    Terminal,
  ];

  return (
    <section className="services-section section" id="skills">
      <div className="container services-layout">
        <div className="services-intro">
          <span className="eyebrow" data-reveal>
            <span className="section-index">02 /</span> {copy.skillsEyebrow}
          </span>
          <h2>
            <SplitLines text={pages.skillsTitle} />
          </h2>
          <p data-reveal>{copy.skillsDescription}</p>
          <ArrowDownRight
            className="services-arrow"
            size={48}
            strokeWidth={1}
            aria-hidden="true"
            data-reveal
          />
        </div>

        <div className="services-list">
          {skills.map((skill, idx) => {
            const Icon = skillIcons[idx % skillIcons.length];
            const isExpanded = expandedId === skill.id;
            return (
              <article
                key={skill.id}
                className={`service-row ${isExpanded ? 'expanded' : ''}`}
                data-reveal
              >
                <button
                  type="button"
                  className="service-heading"
                  aria-expanded={isExpanded}
                  aria-controls={`skill-${skill.id}`}
                  onClick={() => {
                    setExpandedId(isExpanded ? null : skill.id);
                    window.setTimeout(() => ScrollTrigger.refresh(), 450);
                  }}
                >
                  <span className="service-number">0{idx + 1}</span>
                  <Icon className="service-icon" size={22} />
                  <h3>{skill.title}</h3>
                  <span className="service-toggle">
                    {isExpanded ? <Minus size={19} /> : <Plus size={19} />}
                  </span>
                </button>

                <div
                  className="service-body"
                  id={`skill-${skill.id}`}
                  inert={!isExpanded}
                >
                  <div>
                    <p>{skill.description}</p>
                    <div className="service-tools">
                      {skill.tools.join('  /  ')}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ToolkitSection() {
  const { frameworks, pages, copy } = PORTFOLIO_DATA;
  const [selectedId, setSelectedId] = useState(frameworks[0]?.id ?? '');
  const activeItem =
    frameworks.find((item) => item.id === selectedId) ?? frameworks[0];

  if (!activeItem) return null;

  return (
    <section className="frameworks-section section" id="frameworks">
      <div className="container">
        <div className="section-heading centered" data-reveal>
          <span className="eyebrow">
            <span className="section-index">02.1 /</span> {copy.frameworksEyebrow}
          </span>
          <h2>{pages.frameworksTitle}</h2>
          <p>{pages.frameworksDescription}</p>
        </div>

        <div
          className="frameworks-grid"
          role="group"
          aria-label="Everyday toolkit and technologies"
        >
          {frameworks.map((item) => {
            const isActive = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`framework-item ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setSelectedId(item.id)}
                data-reveal
              >
                <ToolkitIcon symbol={item.symbol} />
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.category}</small>
                </span>
                {isActive ? <Check size={16} /> : <ArrowUpRight size={16} />}
              </button>
            );
          })}
        </div>

        <div className="framework-detail" aria-live="polite">
          <span className="framework-detail-label">{activeItem.name}</span>
          <p key={activeItem.id}>{activeItem.description}</p>
          <span className="framework-detail-index">
            {String(frameworks.indexOf(activeItem) + 1).padStart(2, '0')} /{' '}
            {String(frameworks.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}

export function CertificatesSection() {
  const { certificates } = PORTFOLIO_DATA;
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(
    null
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion() || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--pointer-x', `${rx * 100}%`);
    e.currentTarget.style.setProperty('--pointer-y', `${ry * 100}%`);
    e.currentTarget.style.setProperty('--tilt-x', `${(0.5 - ry) * 5}deg`);
    e.currentTarget.style.setProperty('--tilt-y', `${(rx - 0.5) * 7}deg`);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
    e.currentTarget.style.setProperty('--pointer-x', '50%');
    e.currentTarget.style.setProperty('--pointer-y', '50%');
  };

  return (
    <section className="certificates-section section" id="certificates">
      <div className="container">
        <div className="certificates-heading" data-reveal>
          <div>
            <span className="eyebrow">
              <span className="section-index">03 /</span> VERIFIED CREDENTIALS
            </span>
            <h2>
              Certificates &amp;
              <br />
              training.
            </h2>
          </div>
          <p>
            Official certificates from intensive training in AI Engineering,
            Huawei HCIA-AI V4.0, and Web Design. Click any certificate to inspect
            it full-size.
          </p>
        </div>

        <div className="certificates-grid">
          {certificates.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              className="certificate-card"
              data-reveal
              aria-label={`Open full certificate: ${cert.title}`}
              onClick={() => setLightboxCert(cert)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ animationDelay: `${idx * 110}ms` }}
            >
              <span className="certificate-number">
                0{idx + 1} / 0{certificates.length}
              </span>
              <div className="certificate-preview">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate issued by ${cert.issuer}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="certificate-scan" aria-hidden="true" />
                <span className="certificate-view">
                  <Award size={17} /> VIEW CERTIFICATE <ArrowUpRight size={15} />
                </span>
              </div>
              <div className="certificate-info">
                <div className="certificate-meta">
                  <span>{cert.category}</span>
                  <span>{cert.year}</span>
                </div>
                <h3>{cert.title}</h3>
                <span className="certificate-issuer">{cert.issuer}</span>
                <p>{cert.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxCert && (
        <Modal
          title={`${lightboxCert.title} — ${lightboxCert.issuer}`}
          onClose={() => setLightboxCert(null)}
          className="image-modal"
        >
          <img
            src={lightboxCert.image}
            alt={`${lightboxCert.title} certificate from ${lightboxCert.issuer}`}
          />
          <div className="lightbox-caption">
            <div>
              <h3>{lightboxCert.title}</h3>
              <p>
                {lightboxCert.issuer} · {lightboxCert.details}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

function ProjectCard({
  project,
  index,
  navigate,
}: {
  project: ProjectItem;
  index: number;
  navigate: (to: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      prefersReducedMotion() ||
      e.pointerType !== 'mouse' ||
      !cardRef.current
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    gsap.to(cardRef.current, {
      rotationY: (e.clientX - rect.left - rect.width / 2) / 160,
      rotationX: -(e.clientY - rect.top - rect.height / 2) / 180,
      transformPerspective: 1200,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  return (
    <div
      ref={cardRef}
      className="project-card"
      data-project-cursor
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        if (!cardRef.current) return;
        gsap.to(cardRef.current, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      }}
      style={{ animationDelay: `${index * 65}ms` }}
    >
      <a
        href={`/projects/${project.slug}`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/projects/${project.slug}`);
        }}
        aria-label={`Open project details for ${project.title}`}
      >
        <div className="project-image" data-image-reveal>
          <img
            src={project.image}
            alt={`${project.title} — ${project.category}`}
            loading="lazy"
            decoding="async"
            width={1100}
            height={760}
          />
          <span className="project-image-arrow">
            <ArrowUpRight size={21} />
          </span>
        </div>

        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.files.join(' · ')}</span>
        </div>

        <div className="project-title-row">
          <h3>{project.title}</h3>
          <ArrowUpRight size={24} />
        </div>
      </a>

      <p>{project.summary}</p>

      <div className="project-card-footer" data-no-project-cursor>
        <div className="project-tags">
          {project.tools.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-code-link"
          aria-label={`View ${project.title} code on GitHub`}
        >
          <GitHubIcon size={13} />
          <span>View Code</span>
          <ArrowUpRight size={12} />
        </a>
      </div>
    </div>
  );
}

export function ProjectsSection({
  navigate,
}: {
  navigate: (to: string) => void;
}) {
  const { projects, pages, copy } = PORTFOLIO_DATA;
  const [filter, setFilter] = useState<string>('All projects');

  const filtered =
    filter === 'All projects'
      ? projects
      : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(timer);
  }, [filter]);

  const tabs = [
    { name: 'All projects', label: copy.filterAll, icon: Layers },
    { name: 'Data & Analytics', label: copy.filterAnalytics, icon: Database },
    { name: 'Machine Learning', label: copy.filterML, icon: BrainCircuit },
    { name: 'BI & Dashboards', label: copy.filterBI, icon: BarChart3 },
  ];

  return (
    <section className="projects-section section" id="projects">
      <div className="container">
        <div className="section-heading centered" data-reveal>
          <span className="eyebrow">
            <span className="section-index">04 /</span> {copy.projectsEyebrow}
          </span>
          <h2>
            {pages.projectsTitle}
            <sup>({String(projects.length).padStart(2, '0')})</sup>
          </h2>
          <p>{pages.projectsDescription}</p>
        </div>

        <div
          className="project-filters"
          role="tablist"
          aria-label="Filter projects by discipline"
          data-reveal
        >
          {tabs.map(({ name, label, icon: TabIcon }) => (
            <button
              key={name}
              type="button"
              role="tab"
              tabIndex={filter === name ? 0 : -1}
              id={`tab-${name.replace(/[^a-zA-Z0-9]+/g, '-')}`}
              aria-controls="projects-panel"
              aria-selected={filter === name}
              className={filter === name ? 'selected' : ''}
              onClick={() => setFilter(name)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  const curIdx = tabs.findIndex((t) => t.name === filter);
                  const nextIdx =
                    (curIdx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) %
                    tabs.length;
                  const nextName = tabs[nextIdx].name;
                  setFilter(nextName);
                  document
                    .getElementById(
                      `tab-${nextName.replace(/[^a-zA-Z0-9]+/g, '-')}`
                    )
                    ?.focus();
                }
              }}
            >
              <TabIcon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div
          className="projects-grid"
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`tab-${filter.replace(/[^a-zA-Z0-9]+/g, '-')}`}
          key={filter}
        >
          {filtered.length > 0 ? (
            filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                navigate={navigate}
              />
            ))
          ) : (
            <div className="empty-state">{copy.projectEmpty}</div>
          )}
        </div>

        <p className="projects-footnote" data-reveal>
          {copy.projectsFootnote}{' '}
          <a href="#contact" className="animated-link">
            {copy.projectsConversation} <ArrowUpRight size={14} />
          </a>
        </p>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { profile, pages, copy } = PORTFOLIO_DATA;
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle'
  );
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (String(data.website || '').trim() !== '') return;

    setStatus('sending');
    setErrorMsg('');

    try {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${String(data.name || 'Visitor')}`
      );
      const body = encodeURIComponent(
        `${String(data.message || '')}\n\nFrom: ${String(
          data.name || ''
        )}\nEmail: ${String(data.email || '')}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      form.reset();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not open email client. Please reach out directly via email.'
      );
      setStatus('error');
    }
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="eyebrow" data-reveal>
            <span className="section-index">05 /</span> {copy.contactEyebrow}
          </span>
          <h2>
            <SplitLines text={pages.contactTitle} />
          </h2>
          <p data-reveal>{pages.contactDescription}</p>

          <a
            className="contact-email animated-link"
            href={`mailto:${profile.email}`}
            data-reveal
          >
            <Mail size={18} />
            {profile.email}
            <ArrowUpRight size={17} />
          </a>

          <div className="contact-availability" data-reveal>
            <span
              className={`status-dot ${profile.available ? '' : 'unavailable'}`}
            />
            {profile.available ? copy.contactAvailable : copy.contactBusy}
          </div>
        </div>

        <div className="contact-form-wrap" data-reveal>
          {status === 'success' ? (
            <div className="contact-success" role="status">
              <span className="success-symbol">
                <Check size={28} />
              </span>
              <span className="eyebrow">{copy.contactSuccessEyebrow}</span>
              <h3>{copy.contactSuccessTitle}</h3>
              <p>{copy.contactSuccessBody}</p>
              <button
                type="button"
                className="text-button"
                onClick={() => setStatus('idle')}
              >
                {copy.contactAnother} <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-intro">
                <span>{copy.contactFormIntro}</span>
                <ArrowDownRight size={24} />
              </div>

              <div className="form-two-col">
                <label>
                  {copy.contactName} <span>*</span>
                  <input
                    name="name"
                    placeholder={copy.contactNamePlaceholder}
                    autoComplete="name"
                    minLength={2}
                    maxLength={150}
                    required
                  />
                </label>

                <label>
                  {copy.contactEmail} <span>*</span>
                  <input
                    type="email"
                    name="email"
                    placeholder={copy.contactEmailPlaceholder}
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
              </div>

              <label>
                {copy.contactMessage} <span>*</span>
                <textarea
                  name="message"
                  placeholder={copy.contactMessagePlaceholder}
                  rows={4}
                  minLength={10}
                  maxLength={5000}
                  required
                />
              </label>

              <label className="honeypot" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>

              {errorMsg && (
                <p className="form-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <div className="contact-form-bottom">
                <span>{copy.contactPrivacy}</span>
                <Magnetic>
                  <button
                    className="button primary"
                    disabled={status === 'sending'}
                    type="submit"
                  >
                    {status === 'sending'
                      ? copy.contactSending
                      : copy.contactSubmit}
                    {status === 'sending' ? (
                      <LoaderCircle size={16} className="spin" />
                    ) : (
                      <Send size={16} />
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer({ navigate }: { navigate: (to: string) => void }) {
  const { profile, pages, copy } = PORTFOLIO_DATA;
  const [signing, setSigning] = useState(false);

  const socialLinks = [
    { name: 'GitHub', url: profile.github, icon: GitHubIcon, external: true },
    {
      name: 'LinkedIn',
      url: profile.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      name: 'Email',
      url: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-top">
          <p>{pages.footerNote}</p>

          <div className="footer-social">
            {socialLinks.map(({ name, url, icon: Icon, external }) => (
              <a
                key={name}
                className="animated-link"
                href={url}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <Icon size={14} />
                {name}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>

          <button
            type="button"
            className="back-to-top"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? 'instant' : 'smooth',
              })
            }
          >
            <ArrowUp size={20} />
          </button>
        </div>

        <div
          className={`footer-wordmark-wrap${signing ? ' is-signing' : ''}`}
          onMouseMove={() => {
            if (!signing) setSigning(true);
          }}
          onMouseLeave={() => setSigning(false)}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="footer-wordmark"
            aria-label="Home"
          >
            {profile.brand}
            <span>.</span>
          </a>

          <SignatureMark
            className="footer-signature"
            text={pages.signatureText || profile.name}
          />
          <span className="footer-signoff">{copy.footerSignoff}</span>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{copy.footerCredit}</span>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            {copy.footerGitHub} <ArrowUpRight size={11} />
          </a>
        </div>
      </div>
    </footer>
  );
}
