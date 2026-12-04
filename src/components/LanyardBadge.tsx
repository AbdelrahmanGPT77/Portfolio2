import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { RotateCcw } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { prefersReducedMotion } from '../hooks/usePortfolioAnimations';
import { SignatureMark } from './Sections';

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

export function LanyardBadge() {
  const { profile, card } = PORTFOLIO_DATA;
  const containerRef = useRef<HTMLDivElement>(null);
  const badgePosRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const strapAnchorRef = useRef<HTMLSpanElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const lanyardId = `lanyard-${useId().replace(/:/g, '')}`;

  const physicsRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    visible: true,
    spring: false,
    maxScroll: 0,
  });

  const dragRef = useRef<{
    startX: number;
    startY: number;
    clientX: number;
    clientY: number;
    pointerId: number;
    maxY: number;
  } | null>(null);

  const releaseRef = useRef<() => void>(() => {});

  const toSvgCoords = (clientX: number, clientY: number) => {
    const ctm = svgRef.current?.getScreenCTM();
    return ctm
      ? new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse())
      : new DOMPoint(clientX, clientY);
  };

  useEffect(() => {
    const posEl = badgePosRef.current;
    const svgEl = svgRef.current;
    const anchorEl = strapAnchorRef.current;
    if (!posEl || !svgEl || !anchorEl) return;

    const heroEl = containerRef.current?.closest('.hero');
    const phys = physicsRef.current;

    const setX = gsap.quickSetter(posEl, 'x', 'px');
    const setY = gsap.quickSetter(posEl, 'y', 'px');
    const setRotation = gsap.quickSetter(posEl, 'rotation', 'deg');

    const updateStrap = () => {
      const ctm = svgEl.getScreenCTM();
      if (!ctm) return;

      const rect = anchorEl.getBoundingClientRect();
      const pt = new DOMPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
      ).matrixTransform(ctm.inverse());

      const slack = clamp(1 - Math.max(0, pt.y - 280) / 850, 0.18, 1);
      const midX = 318 + (pt.x - 318) * 0.45 - 72 * slack;
      const midY = Math.max(50, (pt.y + 35) * 0.49);

      const d = `M 318 -45 C 312 40 ${midX - 30 * slack} ${midY - 65 * slack} ${midX} ${midY} C ${midX + 25 * slack} ${midY + 75 * slack} ${pt.x + 12 * slack} ${pt.y - 50} ${pt.x} ${pt.y}`;
      pathRef.current?.setAttribute('d', d);
    };

    const triggerRelease = () => {
      if (
        !dragRef.current &&
        !phys.spring &&
        Math.abs(phys.x) + Math.abs(phys.y) < 1
      ) {
        return;
      }

      dragRef.current = null;
      phys.spring = true;
      posEl.dataset.dragging = 'false';

      gsap.to(tiltRef.current, {
        rotationX: 0,
        rotationY: 0,
        duration: prefersReducedMotion() ? 0 : 0.6,
        overwrite: 'auto',
      });

      if (prefersReducedMotion()) {
        phys.x = 0;
        phys.y = 0;
        phys.vx = 0;
        phys.vy = 0;
        phys.spring = false;
        setX(0);
        setY(0);
        setRotation(11);
        updateStrap();
        heroEl?.classList.remove('is-card-dragging');
      }
    };

    releaseRef.current = triggerRelease;

    let lastTime = 0;
    const onTick = (time: number) => {
      if (!phys.visible && !dragRef.current && !phys.spring) return;
      const dt = lastTime ? clamp((time - lastTime) * 60, 0.4, 1.8) : 1;
      lastTime = time;

      if (dragRef.current) {
        const drag = dragRef.current;
        const scrollStep =
          drag.clientY > window.innerHeight - 80
            ? clamp((drag.clientY - window.innerHeight + 80) * 0.35, 0, 20)
            : drag.clientY < 65
            ? -clamp((65 - drag.clientY) * 0.3, 0, 17)
            : 0;

        if (
          scrollStep &&
          ((scrollStep > 0 && window.scrollY < phys.maxScroll) ||
            (scrollStep < 0 && window.scrollY > 0))
        ) {
          window.scrollBy(0, scrollStep * dt);
        }

        const svgPt = toSvgCoords(drag.clientX, drag.clientY);
        const targetX = clamp(svgPt.x - drag.startX, -850, 450);
        const targetY = clamp(svgPt.y - drag.startY, -135, drag.maxY);
        phys.vx = (targetX - phys.x) * 0.35;
        phys.vy = (targetY - phys.y) * 0.35;
        phys.x = targetX;
        phys.y = targetY;
      } else if (phys.spring) {
        phys.vx = (phys.vx - phys.x * 0.022 * dt) * Math.pow(0.83, dt);
        phys.vy = (phys.vy - phys.y * 0.022 * dt) * Math.pow(0.83, dt);
        phys.x += phys.vx * dt;
        phys.y += phys.vy * dt;

        if (phys.y < -135) {
          phys.y = -135;
          phys.vy *= -0.22;
        }

        if (
          Math.abs(phys.x) +
            Math.abs(phys.y) +
            Math.abs(phys.vx) +
            Math.abs(phys.vy) <
          0.35
        ) {
          phys.x = 0;
          phys.y = 0;
          phys.vx = 0;
          phys.vy = 0;
          phys.spring = false;
          heroEl?.classList.remove('is-card-dragging');
        }
      } else if (prefersReducedMotion()) {
        return;
      }

      const idle = !dragRef.current && !phys.spring && !prefersReducedMotion();
      setX(phys.x);
      setY(phys.y + (idle ? Math.sin(time * 0.8) * 3 : 0));
      setRotation(
        11 +
          clamp(phys.x * 0.014 - phys.vx * 0.25, -16, 16) +
          (idle ? Math.sin(time * 0.65) * 1.1 : 0)
      );
      updateStrap();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        phys.visible = entries[0].isIntersecting;
      },
      { rootMargin: '100px' }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    window.addEventListener('resize', updateStrap);
    gsap.ticker.add(onTick);
    setRotation(11);
    updateStrap();

    return () => {
      gsap.ticker.remove(onTick);
      observer.disconnect();
      window.removeEventListener('resize', updateStrap);
      heroEl?.classList.remove('is-card-dragging');
      gsap.killTweensOf(tiltRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest('button, a')) return;
    e.preventDefault();
    e.currentTarget.dataset.inputMode = 'pointer';
    e.currentTarget.focus({ preventScroll: true });

    const svgPt = toSvgCoords(e.clientX, e.clientY);
    const ctm = svgRef.current?.getScreenCTM();
    const scale = ctm ? Math.hypot(ctm.a, ctm.b) : 1;
    const scrollHeight = document.documentElement.scrollHeight;
    const heroEl = containerRef.current?.closest('.hero') as HTMLElement | null;

    physicsRef.current.maxScroll = scrollHeight - window.innerHeight;
    dragRef.current = {
      startX: svgPt.x - physicsRef.current.x,
      startY: svgPt.y - physicsRef.current.y,
      clientX: e.clientX,
      clientY: e.clientY,
      pointerId: e.pointerId,
      maxY: Math.max(
        1000,
        (scrollHeight + window.innerHeight - (heroEl?.offsetTop || 0)) / scale
      ),
    };

    physicsRef.current.spring = false;
    heroEl?.classList.add('is-card-dragging');
    if (badgePosRef.current) badgePosRef.current.dataset.dragging = 'true';

    const revealEl = containerRef.current?.querySelector('.lanyard-reveal');
    if (revealEl) gsap.set(revealEl, { clipPath: 'none' });

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      dragRef.current.clientX = e.clientX;
      dragRef.current.clientY = e.clientY;
      return;
    }

    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    gsap.to(tiltRef.current, {
      rotationY: (e.clientX - rect.left - rect.width / 2) / 43,
      rotationX: -(e.clientY - rect.top - rect.height / 2) / 55,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    e.currentTarget.dataset.inputMode = 'keyboard';
    if (e.target !== e.currentTarget) return;

    const deltas: Record<string, [number, number]> = {
      ArrowDown: [0, 80],
      ArrowUp: [0, -80],
      ArrowLeft: [-50, 0],
      ArrowRight: [50, 0],
    };

    if (e.key === 'Home' || e.key === 'Escape') {
      e.preventDefault();
      releaseRef.current();
    }

    const delta = deltas[e.key];
    if (delta) {
      e.preventDefault();
      physicsRef.current.x += delta[0];
      physicsRef.current.y = clamp(physicsRef.current.y + delta[1], -100, 900);
      physicsRef.current.spring = false;
      containerRef.current?.closest('.hero')?.classList.add('is-card-dragging');
      const revealEl = e.currentTarget.closest('.lanyard-reveal');
      if (revealEl) gsap.set(revealEl, { clipPath: 'none' });
    }
  };

  return (
    <div
      className="hero-lanyard"
      ref={containerRef}
      aria-label={`Interactive identity card for ${profile.name}`}
    >
      <div className="lanyard-reveal">
        <div className="lanyard-parallax">
          <svg
            ref={svgRef}
            className="lanyard-strap"
            viewBox="0 0 560 2000"
            width="560"
            height="2000"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={`${lanyardId}-fabric`}
                x1="240"
                x2="330"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#121820" />
                <stop offset="0.5" stopColor="#2a3039" />
                <stop offset="1" stopColor="#11151c" />
              </linearGradient>
              <path
                ref={(el) => {
                  pathRef.current = el;
                }}
                id={lanyardId}
                d="M318 -45C300 68 222 91 241 182C252 226 307 225 305 286"
              />
            </defs>
            <use href={`#${lanyardId}`} stroke="#59606b" strokeWidth="47" />
            <use
              href={`#${lanyardId}`}
              stroke={`url(#${lanyardId}-fabric)`}
              strokeWidth="44"
            />
            <use
              href={`#${lanyardId}`}
              stroke="#9da4b0"
              strokeOpacity="0.16"
              strokeWidth="36"
              strokeDasharray="1 3"
            />
            <text
              fill="#d0d2d4"
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="3"
              dy="4"
            >
              <textPath href={`#${lanyardId}`} startOffset="4%">
                {card.strapText} + {card.brandText}.
              </textPath>
            </text>
          </svg>

          <div ref={badgePosRef} className="badge-position" data-dragging="false">
            <div
              ref={tiltRef}
              className="badge-tilt"
              tabIndex={0}
              role="group"
              aria-label={card.dragHint}
              aria-describedby={`${lanyardId}-instructions`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={() => releaseRef.current()}
              onPointerCancel={() => releaseRef.current()}
              onLostPointerCapture={() => {
                if (dragRef.current) releaseRef.current();
              }}
              onPointerLeave={() => {
                if (!dragRef.current) {
                  gsap.to(tiltRef.current, {
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.7,
                    overwrite: 'auto',
                  });
                }
              }}
              onKeyDown={handleKeyDown}
            >
              <span ref={strapAnchorRef} className="strap-attachment" />
              <div className="badge-clip" aria-hidden="true">
                <div className="clip-hole" />
                <div className="clip-metal" />
                <div className="clip-ring" />
              </div>

              <div
                className="identity-badge"
                style={
                  {
                    '--card-accent': card.accentColor,
                    '--card-paper': card.paperColor,
                  } as React.CSSProperties
                }
              >
                <div className="badge-punch" />

                <div className="badge-topline">
                  <span className="badge-symbol">
                    {profile.brand.charAt(0)}
                    <span>.</span>
                  </span>
                  <span>
                    {card.heading}
                    <br />
                    {card.roleText}
                  </span>
                  <span className="badge-edition">
                    {card.editionLabel}
                    <br />
                    {card.editionYear}
                  </span>
                </div>

                <div
                  className="badge-title"
                  style={{
                    fontSize: `${Math.min(
                      69,
                      552 / Math.max(1, card.titleLineOne.length)
                    )}px`,
                  }}
                >
                  {card.titleLineOne}
                  <br />
                  <span
                    className="badge-role-line"
                    style={{
                      fontSize: `${Math.min(
                        60,
                        540 / Math.max(1, card.titleLineTwo.length)
                      )}px`,
                    }}
                  >
                    {card.titleLineTwo}
                  </span>
                  <span className="badge-star">{card.mark}</span>
                </div>

                <div className="badge-photo">
                  <div className="morph-portrait">
                    <img
                      className="portrait-original"
                      src={profile.portrait}
                      alt={`Portrait of ${profile.name}`}
                      width={720}
                      height={1080}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      draggable={false}
                    />
                    <SignatureMark text={PORTFOLIO_DATA.pages.signatureText} />
                  </div>
                  <span className="badge-photo-caption">{card.photoCaption}</span>
                </div>

                <div className="badge-name">
                  <span
                    style={{
                      fontSize: `${Math.min(
                        19,
                        390 / Math.max(1, card.displayName.length)
                      )}px`,
                    }}
                  >
                    {card.displayName.toUpperCase()}
                  </span>
                  <span>{card.identifier}</span>
                </div>

                <div className="badge-bottom">
                  <span>
                    {card.footerLineOne}
                    <br />
                    {card.footerLineTwo}
                  </span>
                  <div className="barcode" />
                  <span className="badge-small-logo">{profile.firstName.toLowerCase()}.</span>
                </div>
              </div>

              <button
                type="button"
                className="lanyard-reset"
                aria-label={card.resetLabel}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  physicsRef.current.spring = true;
                  releaseRef.current();
                }}
              >
                <RotateCcw size={13} />
              </button>
            </div>

            <span className="lanyard-interaction-hint" aria-hidden="true">
              {card.dragHint}
              <span>{card.keyboardHint}</span>
            </span>

            <span className="sr-only" id={`${lanyardId}-instructions`}>
              {card.dragHint} {card.keyboardHint}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
