import { useLayoutEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function usePortfolioAnimations(
  scopeRef: RefObject<HTMLDivElement | null>,
  entranceDelay = 0
) {
  useLayoutEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    let lenis: Lenis | undefined;
    let tickerCallback: ((time: number) => void) | undefined;

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        lenis = new Lenis({
          duration: 1.1,
          smoothWheel: true,
          syncTouch: false,
          anchors: { offset: -100 },
          prevent: (node) => node.hasAttribute('data-lenis-prevent'),
        });

        lenis.on('scroll', ScrollTrigger.update);
        tickerCallback = (time: number) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          delay: entranceDelay,
        });

        if (root.querySelector('.hero')) {
          tl.from('.hero-line > span', {
            yPercent: 110,
            rotate: 3,
            duration: 1.15,
            stagger: 0.105,
          })
            .from(
              '.hero-copy, .hero-actions',
              {
                y: 24,
                opacity: 0,
                duration: 0.85,
                stagger: 0.1,
              },
              '-=0.7'
            )
            .fromTo(
              '.lanyard-reveal',
              { clipPath: 'inset(0 0 100% 0)', y: -45, scale: 1.1 },
              {
                clipPath: 'inset(0 0 0% 0)',
                y: 0,
                scale: 1,
                duration: 1.55,
                ease: 'power4.inOut',
                onComplete: () => {
                  gsap.set(root.querySelector('.lanyard-reveal'), {
                    clipPath: 'none',
                  });
                },
              },
              0
            )
            .from(
              '.hero-bottom',
              {
                opacity: 0,
                y: 12,
                duration: 0.8,
              },
              '-=0.6'
            );

          gsap.to('.hero-words', {
            y: 85,
            opacity: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          });

          gsap.to('.lanyard-parallax', {
            y: -95,
            rotation: 6,
            scale: 0.95,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.5,
            },
          });
        }

        const progressEl = root.querySelector('[data-scroll-progress]');
        if (progressEl) {
          ScrollTrigger.create({
            start: 0,
            end: () => ScrollTrigger.maxScroll(window),
            onUpdate: (self) => {
              gsap.set(progressEl, { scaleX: self.progress });
            },
          });
        }

        const eduLine = root.querySelector('.education-line > span');
        if (eduLine) {
          gsap.fromTo(
            eduLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.education-timeline',
                start: 'top 75%',
                end: 'bottom 65%',
                scrub: 0.8,
              },
            }
          );
        }

        gsap.utils.toArray<HTMLElement>('[data-signature]').forEach((el) => {
          const mask = el.querySelector('.signature-ink-mask');
          const flourish = el.querySelector('.signature-flourish');
          if (mask) {
            gsap.fromTo(
              mask,
              { scaleX: 0, transformOrigin: 'left center' },
              {
                scaleX: 1,
                duration: 1,
                ease: 'power2.inOut',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 94%',
                  toggleActions: 'play none none reset',
                },
              }
            );
          }
          if (flourish) {
            gsap.fromTo(
              flourish,
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                duration: 0.8,
                delay: 0.6,
                scrollTrigger: {
                  trigger: el,
                  start: 'top 94%',
                  toggleActions: 'play none none reset',
                },
              }
            );
          }
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 91%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-line-reveal]').forEach((el) => {
          gsap.from(el.querySelectorAll('.line-inner'), {
            yPercent: 105,
            rotate: 2,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(12% 0 12% 0)' },
            {
              clipPath: 'inset(0% 0 0% 0)',
              duration: 1.25,
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: el,
                start: 'top 94%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        mm.add('(min-width: 1024px)', () => {
          gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -6, scale: 1.12 },
              {
                yPercent: 6,
                scale: 1.12,
                ease: 'none',
                scrollTrigger: {
                  trigger: el.parentElement,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1.3,
                },
              }
            );
          });

          const intro = root.querySelector<HTMLElement>('.services-intro');
          const list = root.querySelector<HTMLElement>('.services-list');
          if (intro && list) {
            ScrollTrigger.create({
              trigger: '.services-layout',
              pin: intro,
              start: 'top 180px',
              end: () => `+=${Math.max(1, list.offsetHeight - intro.offsetHeight)}`,
              pinSpacing: false,
              invalidateOnRefresh: true,
            });
          }
        });

        if (root.querySelector('.footer-wordmark')) {
          gsap.from('.footer-wordmark', {
            yPercent: 42,
            opacity: 0,
            duration: 1.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.site-footer',
              start: 'top 95%',
              once: true,
            },
          });
        }

        if (root.querySelector('.footer-social a')) {
          gsap.from('.footer-social a', {
            y: 16,
            opacity: 0,
            stagger: 0.1,
            duration: 0.7,
            scrollTrigger: {
              trigger: '.site-footer',
              start: 'top 95%',
              once: true,
            },
          });
        }
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    const timer = window.setTimeout(refresh, 500);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', refresh);
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      lenis?.destroy();
      mm.revert();
      ctx.revert();
    };
  }, [scopeRef, entranceDelay]);
}
