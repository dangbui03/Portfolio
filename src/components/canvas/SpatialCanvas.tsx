'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Mail, Moon, Sun } from 'lucide-react';
import LaptopHero from '@/components/hero/LaptopHero';
import {
  CONTACT_EMAIL,
  NAV_OPTIONS,
  ROUTE_META,
  type PortfolioRoute,
} from '@/lib/routes';

export interface SpatialCanvasProps {
  initialRoute?: PortfolioRoute;
}

interface NodeCoordinate {
  x: string;
  y: string;
}

/**
 * Spatial 2D coordinates for each route relative to the Workstation center (0vw, 0dvh).
 */
const SPATIAL_COORDS: Record<PortfolioRoute, NodeCoordinate> = {
  '/': { x: '0vw', y: '0dvh' },
  '/about': { x: '100vw', y: '100dvh' },
  '/blog': { x: '-100vw', y: '100dvh' },
  '/projects': { x: '100vw', y: '-100dvh' },
  '/contact': { x: '-100vw', y: '-100dvh' },
};

function normalizeRoute(pathname: string): PortfolioRoute {
  if (pathname.startsWith('/about')) return '/about';
  if (pathname.startsWith('/blog')) return '/blog';
  if (pathname.startsWith('/projects')) return '/projects';
  if (pathname.startsWith('/contact')) return '/contact';
  return '/';
}

interface SubpageLayoutProps {
  route: Exclude<PortfolioRoute, '/'>;
  isActive: boolean;
  positionClass: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  intro: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (route: PortfolioRoute) => void;
  children: React.ReactNode;
}

function SubpageLayout({
  route,
  isActive,
  positionClass,
  headingRef,
  intro,
  theme,
  onToggleTheme,
  onNavigate,
  children,
}: SubpageLayoutProps) {
  const info = ROUTE_META[route];
  const headingId = `heading-${route.slice(1)}`;

  const handleLinkClick = (
    target: PortfolioRoute,
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <section
      inert={!isActive}
      aria-hidden={!isActive}
      aria-labelledby={headingId}
      className={`rpg-stage-backdrop absolute flex h-dvh w-screen flex-col overflow-y-auto ${positionClass}`}
    >
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-inner)] bg-[var(--bg-window)] px-4 py-2.5 sm:px-8">
        <Link
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border border-[var(--border-inner)] bg-[var(--bg-window-alt)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-frame)]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Return to Workstation</span>
          <span className="hidden text-xs text-[var(--ink-secondary)] sm:inline">
            (Esc)
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          <nav
            aria-label="Pages"
            className="flex flex-wrap items-center gap-1 sm:gap-1.5"
          >
            {NAV_OPTIONS.map((option) => {
              const current = option.href === route;
              return (
                <Link
                  key={option.href}
                  href={option.href}
                  aria-current={current ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(option.href, e)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-[3px] px-2.5 py-1.5 text-sm font-medium transition-colors sm:min-h-[40px] sm:px-3 ${
                    current
                      ? 'bg-[var(--bg-window-alt)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-window-alt)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {current && (
                    <span
                      aria-hidden="true"
                      className="text-xs text-[var(--accent-crimson)]"
                    >
                      ▸
                    </span>
                  )}
                  <span>{option.label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to light folio theme'
                : 'Switch to dark grimoire theme'
            }
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--border-inner)] bg-[var(--bg-window-alt)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-frame)] sm:min-h-[40px]"
          >
            {theme === 'dark' ? (
              <Sun
                className="h-3.5 w-3.5 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
            ) : (
              <Moon
                className="h-3.5 w-3.5 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
            )}
            <span>{theme === 'dark' ? 'Folio' : 'Grimoire'}</span>
          </button>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-8 sm:py-12">
        <p className="font-serif text-sm italic text-[var(--accent-crimson)]">
          Chapter {info.numeral} · {info.label}
        </p>

        <h1
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 mb-3 font-serif text-3xl font-semibold text-[var(--ink-primary)] sm:text-5xl"
        >
          {info.label}
        </h1>

        <p className="mb-8 text-base leading-relaxed text-[var(--ink-secondary)]">
          {intro}
        </p>

        <div className="rpg-window divide-y divide-[var(--border-inner)]">
          {children}
        </div>
      </div>
    </section>
  );
}

export default function SpatialCanvas({
  initialRoute = '/',
}: SpatialCanvasProps) {
  const [activeRoute, setActiveRoute] = useState<PortfolioRoute>(initialRoute);
  const activeRouteRef = useRef<PortfolioRoute>(initialRoute);
  const prefersReducedMotion = useReducedMotion();

  const [themeOverride, setThemeOverride] = useState<'dark' | 'light' | null>(
    null,
  );
  const [osTheme, setOsTheme] = useState<'dark' | 'light'>('dark');

  const homeHeadingRef = useRef<HTMLHeadingElement>(null);
  const aboutHeadingRef = useRef<HTMLHeadingElement>(null);
  const projectsHeadingRef = useRef<HTMLHeadingElement>(null);
  const blogHeadingRef = useRef<HTMLHeadingElement>(null);
  const contactHeadingRef = useRef<HTMLHeadingElement>(null);
  const didMountRef = useRef(false);

  const activeTheme = themeOverride ?? osTheme;

  useEffect(() => {
    activeRouteRef.current = activeRoute;
  }, [activeRoute]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const sync = () => setOsTheme(mq.matches ? 'light' : 'dark');
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (themeOverride) {
      document.documentElement.dataset.theme = themeOverride;
    } else {
      delete document.documentElement.dataset.theme;
    }
  }, [themeOverride]);

  const handleToggleTheme = useCallback(() => {
    setThemeOverride((prev) => {
      const current = prev ?? osTheme;
      return current === 'dark' ? 'light' : 'dark';
    });
  }, [osTheme]);

  // Update document title and focus active route heading on navigation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = ROUTE_META[activeRoute].pageTitle;

    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }

    const headingMap: Record<
      PortfolioRoute,
      React.RefObject<HTMLHeadingElement | null>
    > = {
      '/': homeHeadingRef,
      '/about': aboutHeadingRef,
      '/projects': projectsHeadingRef,
      '/blog': blogHeadingRef,
      '/contact': contactHeadingRef,
    };

    const raf = requestAnimationFrame(() => {
      headingMap[activeRoute].current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(raf);
  }, [activeRoute]);

  const navigateTo = useCallback((target: PortfolioRoute) => {
    if (activeRouteRef.current === target) return;
    activeRouteRef.current = target;
    if (typeof window !== 'undefined') {
      window.history.pushState({ spatialRoute: target }, '', target);
    }
    setActiveRoute(target);
  }, []);

  const handleInlineLinkClick = (
    target: PortfolioRoute,
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateTo(target);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const nextRoute = normalizeRoute(window.location.pathname);
      activeRouteRef.current = nextRoute;
      setActiveRoute(nextRoute);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeRoute !== '/') {
        navigateTo('/');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRoute, navigateTo]);

  const cameraTarget = SPATIAL_COORDS[activeRoute];

  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-[var(--bg-void)] text-[var(--ink-primary)]">
      <motion.div
        animate={{
          x: cameraTarget.x,
          y: cameraTarget.y,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                type: 'spring',
                stiffness: 150,
                damping: 24,
                mass: 0.9,
              }
        }
        className="relative h-dvh w-screen will-change-transform"
      >
        {/* NODE (0, 0): HOME WORKSTATION (/) */}
        <section
          inert={activeRoute !== '/'}
          aria-hidden={activeRoute !== '/'}
          aria-label="Workstation Home"
          className="absolute top-0 left-0 flex h-dvh w-screen flex-col overflow-hidden"
        >
          <LaptopHero
            onNavigate={navigateTo}
            isActive={activeRoute === '/'}
            theme={activeTheme}
            onToggleTheme={handleToggleTheme}
            headingRef={homeHeadingRef}
          />
        </section>

        {/* NODE (-100vw, -100dvh): ABOUT (/about) */}
        <SubpageLayout
          route="/about"
          isActive={activeRoute === '/about'}
          positionClass="-top-[100dvh] -left-[100vw]"
          headingRef={aboutHeadingRef}
          intro="A personal portfolio built around interactive 3D hardware studies, accessible DOM interfaces, and deliberate software craft."
          theme={activeTheme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigateTo}
        >
          <div className="p-5 sm:p-6">
            <h2 className="font-serif text-xl font-semibold text-[var(--ink-primary)]">
              Interactive 3D &amp; spatial UI
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Combining Three.js and React Three Fiber hardware models with
              keyboard-accessible DOM navigation, real URLs, and reversible
              browser history.
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <h2 className="font-serif text-xl font-semibold text-[var(--ink-primary)]">
              Full-stack web systems
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Building TypeScript and Next.js applications with explicit
              modular boundaries, semantic styling tokens, and verifiable
              behavior.
            </p>
          </div>
        </SubpageLayout>

        {/* NODE (+100vw, -100dvh): JOURNAL (/blog) */}
        <SubpageLayout
          route="/blog"
          isActive={activeRoute === '/blog'}
          positionClass="-top-[100dvh] left-[100vw]"
          headingRef={blogHeadingRef}
          intro="Technical field notes and essays on WebGL rendering, spatial navigation, and web architecture."
          theme={activeTheme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigateTo}
        >
          <div className="p-5 sm:p-6">
            <p className="font-serif text-base font-semibold text-[var(--ink-primary)]">
              No published entries yet — placeholder
            </p>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Articles will appear here once published. Planned topics below are
              drafts with no full text yet.
            </p>
          </div>
          <article className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold text-[var(--ink-primary)]">
                Spring hinge physics &amp; multi-brand laptop geometry in R3F
              </h2>
              <span className="font-serif text-xs italic text-[var(--accent-crimson)]">
                Draft
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Notes on separating instanced keycap geometry from colorway state
              and honoring reduced-motion preferences in useFrame.
            </p>
          </article>
          <article className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold text-[var(--ink-primary)]">
                Accessible spatial routing with inert sections and real links
              </h2>
              <span className="font-serif text-xs italic text-[var(--accent-crimson)]">
                Draft
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Synchronizing pushState camera panning with inert off-screen
              isolation, focus restoration, and native browser Back.
            </p>
          </article>
        </SubpageLayout>

        {/* NODE (-100vw, +100dvh): PROJECTS (/projects) */}
        <SubpageLayout
          route="/projects"
          isActive={activeRoute === '/projects'}
          positionClass="top-[100dvh] -left-[100vw]"
          headingRef={projectsHeadingRef}
          intro="Selected interactive builds and engineering studies."
          theme={activeTheme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigateTo}
        >
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold text-[var(--ink-primary)]">
                Interactive 3D Laptop Workstation
              </h2>
              <span className="font-serif text-xs italic text-[var(--accent-gold)]">
                Live in this portfolio
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Four customizable Three.js hardware silhouettes (MacBook Pro,
              ThinkPad P1, Asus Zephyrus, HP OmniBook) with instanced keycaps,
              factory finishes, and a spatial camera router.
            </p>
            <div className="mt-4">
              <Link
                href="/"
                onClick={(e) => handleInlineLinkClick('/', e)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border border-[var(--border-frame)] bg-[var(--bg-window-alt)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <span>Open workstation</span>
                <span aria-hidden="true" className="text-[var(--accent-gold)]">
                  ▸
                </span>
              </Link>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold text-[var(--ink-primary)]">
                Additional projects (placeholder)
              </h2>
              <span className="font-serif text-xs italic text-[var(--accent-crimson)]">
                Placeholder
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              No external repositories or case studies are wired yet. Add real
              project entries with source links and live demos here.
            </p>
          </div>
        </SubpageLayout>

        {/* NODE (+100vw, +100dvh): CONTACT (/contact) */}
        <SubpageLayout
          route="/contact"
          isActive={activeRoute === '/contact'}
          positionClass="top-[100dvh] left-[100vw]"
          headingRef={contactHeadingRef}
          intro="Reach out regarding projects, collaborations, or engineering inquiries."
          theme={activeTheme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigateTo}
        >
          <div className="p-5 sm:p-6">
            <h2 className="font-serif text-xl font-semibold text-[var(--ink-primary)]">
              Direct correspondence
            </h2>
            {CONTACT_EMAIL ? (
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border border-[var(--accent-crimson)] bg-[var(--accent-crimson-solid)] px-4 py-2 text-sm font-medium text-[#faf3e6] transition-colors hover:bg-[var(--accent-crimson-hover)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Placeholder: set{' '}
                <code className="rounded-[2px] border border-[var(--border-inner)] bg-[var(--bg-window-alt)] px-1.5 py-0.5 font-mono text-xs text-[var(--ink-primary)]">
                  CONTACT_EMAIL
                </code>{' '}
                in{' '}
                <code className="rounded-[2px] border border-[var(--border-inner)] bg-[var(--bg-window-alt)] px-1.5 py-0.5 font-mono text-xs text-[var(--ink-primary)]">
                  src/lib/routes.ts
                </code>{' '}
                to enable direct email dispatch.
              </p>
            )}

            <div className="mt-5">
              <Link
                href="/"
                onClick={(e) => handleInlineLinkClick('/', e)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border border-[var(--border-frame)] bg-[var(--bg-window-alt)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Return to Workstation</span>
              </Link>
            </div>
          </div>
        </SubpageLayout>
      </motion.div>
    </main>
  );
}
