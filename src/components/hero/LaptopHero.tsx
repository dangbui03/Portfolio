'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Laptop,
  Moon,
  Palette,
  Power,
  RotateCw,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import {
  DEFAULT_WALLPAPER_URL,
  LAPTOP_BRANDS,
  getLaptopColorway,
  type LaptopBrandId,
} from '@/components/3D/Laptop3D';
import { NAV_OPTIONS, type PortfolioRoute } from '@/lib/routes';

const Laptop3D = dynamic(() => import('@/components/3D/Laptop3D'), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center font-serif text-sm text-[var(--ink-secondary)]">
      Preparing 3D workstation…
    </div>
  ),
});

export interface LaptopHeroProps {
  onNavigate: (route: PortfolioRoute) => void;
  isActive: boolean;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  wallpaperUrl?: string;
}

export default function LaptopHero({
  onNavigate,
  isActive,
  theme,
  onToggleTheme,
  headingRef,
  wallpaperUrl = DEFAULT_WALLPAPER_URL,
}: LaptopHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const [brand, setBrand] = useState<LaptopBrandId>('apple');
  const [colorwayId, setColorwayId] = useState<string>(
    LAPTOP_BRANDS.apple.colorways[0].id,
  );
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  // Lid starts closed on initial page load
  const [isLidOpen, setIsLidOpen] = useState(false);
  const [isScreenOn, setIsScreenOn] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const customizerPanelRef = useRef<HTMLDivElement>(null);
  const customizerTriggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstDialogLinkRef = useRef<HTMLAnchorElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleToggleLid = () => {
    setIsLidOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsScreenOn(false);
        setIsDialogOpen(false);
      }
      return next;
    });
  };

  const handleTogglePower = () => {
    if (!isLidOpen) return;
    setIsScreenOn((prev) => {
      const next = !prev;
      if (!next) {
        setIsDialogOpen(false);
      }
      return next;
    });
  };

  const handleWallpaperClick = useCallback(() => {
    if (!isLidOpen || !isScreenOn) return;
    setIsDialogOpen((prev) => !prev);
  }, [isLidOpen, isScreenOn]);

  const handleNavClick = (
    route: PortfolioRoute,
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setIsDialogOpen(false);
    setIsCustomizerOpen(false);
    onNavigate(route);
  };

  // Customizer popover Escape + outside click dismissal
  useEffect(() => {
    if (!isCustomizerOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        customizerPanelRef.current &&
        !customizerPanelRef.current.contains(target) &&
        !customizerTriggerRef.current?.contains(target)
      ) {
        setIsCustomizerOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsCustomizerOpen(false);
        customizerTriggerRef.current?.focus();
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isCustomizerOpen]);

  // RPG Command Dialog focus management, Tab trapping, and Escape dismissal
  useEffect(() => {
    if (!isDialogOpen) {
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const raf = requestAnimationFrame(() => {
      firstDialogLinkRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsDialogOpen(false);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isDialogOpen]);

  const activeBrand = LAPTOP_BRANDS[brand];
  const activeColorway = getLaptopColorway(brand, colorwayId);

  const statusText = !isLidOpen
    ? 'Drag to orbit · Lid closed'
    : !isScreenOn
      ? 'Lid open · Press Power'
      : !isDialogOpen
        ? 'Screen on · Click wallpaper or open Commands'
        : 'Commands open · Select a chapter';

  return (
    <div className="rpg-stage-backdrop flex h-full w-full flex-col">
      {/* Row 1: Identity & Direct Top-Level Navigation */}
      <header className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[var(--border-inner)] bg-[var(--bg-window)] px-3 py-2 sm:px-6 sm:py-2.5">
        <div className="flex items-baseline gap-3">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-serif text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl"
          >
            Workstation
          </h1>
          <p className="hidden text-xs text-[var(--ink-secondary)] lg:block">
            3D hardware studies &amp; web engineering
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center gap-1 sm:gap-1.5"
          >
            {NAV_OPTIONS.map((option) => (
              <Link
                key={option.href}
                href={option.href}
                onClick={(e) => handleNavClick(option.href, e)}
                className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-[3px] px-2.5 py-1.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-window-alt)] focus-visible:bg-[var(--bg-window-alt)] sm:min-h-[40px] sm:px-3"
              >
                <span
                  aria-hidden="true"
                  className="text-xs text-[var(--accent-gold)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  ▸
                </span>
                <span>{option.label}</span>
              </Link>
            ))}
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
              <Sun className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
            )}
            <span>{theme === 'dark' ? 'Folio' : 'Grimoire'}</span>
          </button>
        </div>
      </header>

      {/* Row 2: Dedicated 3D Laptop Stage & Contained RPG Command Dialog */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="rpg-engraving-grain pointer-events-none absolute inset-0"
        />

        <div className="relative h-full w-full">
          <Laptop3D
            brand={brand}
            colorwayId={colorwayId}
            wallpaperUrl={wallpaperUrl}
            isLidOpen={isLidOpen}
            isScreenOn={isScreenOn}
            isDialogOpen={isDialogOpen}
            isActive={isActive}
            prefersReducedMotion={Boolean(prefersReducedMotion)}
            onToggleLid={handleToggleLid}
            onScreenWallpaperClick={handleWallpaperClick}
          />
        </div>

        <AnimatePresence>
          {isLidOpen && isScreenOn && isDialogOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setIsDialogOpen(false);
                }
              }}
              className="absolute inset-0 z-30 flex items-end justify-center bg-black/45 p-3 md:items-center md:justify-end md:bg-transparent md:p-6"
            >
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="rpg-command-title"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, scale: 0.98 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, scale: 0.98 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                className="rpg-window flex max-h-full w-full max-w-[340px] flex-col"
              >
                <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-inner)] px-4 py-3">
                  <h2
                    id="rpg-command-title"
                    className="font-serif text-lg font-semibold text-[var(--ink-primary)]"
                  >
                    Commands
                  </h2>
                  <button
                    type="button"
                    onClick={() => setIsDialogOpen(false)}
                    aria-label="Close command menu"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--border-inner)] bg-[var(--bg-window-alt)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-frame)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav
                  aria-label="Workstation commands"
                  className="min-h-0 flex-1 divide-y divide-[var(--border-inner)] overflow-y-auto"
                >
                  {NAV_OPTIONS.map((option, idx) => (
                    <Link
                      key={option.href}
                      ref={idx === 0 ? firstDialogLinkRef : undefined}
                      href={option.href}
                      onClick={(e) => handleNavClick(option.href, e)}
                      className="group flex min-h-[48px] items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg-window-alt)] focus-visible:bg-[var(--bg-window-alt)]"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="w-6 shrink-0 font-serif text-xs font-semibold text-[var(--accent-crimson)]">
                          {option.numeral}
                        </span>
                        <div className="min-w-0">
                          <div className="font-serif text-base font-semibold text-[var(--ink-primary)]">
                            {option.label}
                          </div>
                          <p className="truncate text-xs text-[var(--ink-secondary)]">
                            {option.subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="shrink-0 text-sm text-[var(--accent-gold)] opacity-70 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        ▸
                      </span>
                    </Link>
                  ))}
                </nav>

                <div className="flex shrink-0 items-center justify-between border-t border-[var(--border-inner)] bg-[var(--bg-window-alt)] px-4 py-2 text-xs text-[var(--ink-secondary)]">
                  <span>Select a chapter</span>
                  <span>Esc to close</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Row 3: Bottom Hardware Toolbar */}
      <div
        role="toolbar"
        aria-label="Laptop workstation controls"
        className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[var(--border-inner)] bg-[var(--bg-window)] px-3 py-2 sm:px-6"
      >
        <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
          <RotateCw
            className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]"
            aria-hidden="true"
          />
          <span>{statusText}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            ref={customizerTriggerRef}
            type="button"
            onClick={() => setIsCustomizerOpen((v) => !v)}
            aria-expanded={isCustomizerOpen}
            aria-controls="laptop-customizer-panel"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[3px] border border-[var(--border-inner)] bg-[var(--bg-window-alt)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-frame)] sm:text-sm"
          >
            <Palette
              className="h-3.5 w-3.5 text-[var(--accent-gold)]"
              aria-hidden="true"
            />
            <span>{activeBrand.name}</span>
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-xs border border-[var(--border-frame)]"
              style={{ background: activeColorway.swatch }}
            />
          </button>

          <button
            type="button"
            onClick={handleToggleLid}
            aria-pressed={isLidOpen}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--border-frame)] bg-[var(--bg-window-alt)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-stage-glow)] sm:text-sm"
          >
            <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isLidOpen ? 'Close lid' : 'Open lid'}</span>
          </button>

          {isLidOpen && (
            <button
              type="button"
              onClick={handleTogglePower}
              aria-pressed={isScreenOn}
              aria-label={
                isScreenOn ? 'Turn off laptop screen' : 'Turn on laptop screen'
              }
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                isScreenOn
                  ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-solid)] text-[#faf3e6] hover:bg-[var(--accent-crimson-hover)]'
                  : 'border-[var(--border-frame)] bg-[var(--bg-window-alt)] text-[var(--ink-primary)] hover:border-[var(--accent-crimson)]'
              }`}
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isScreenOn ? 'Power off' : 'Power on'}</span>
            </button>
          )}

          {isLidOpen && isScreenOn && (
            <button
              type="button"
              onClick={() => setIsDialogOpen((prev) => !prev)}
              aria-expanded={isDialogOpen}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--border-frame)] bg-[var(--bg-window-alt)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-gold)] sm:text-sm"
            >
              <Terminal
                className="h-3.5 w-3.5 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
              <span>Commands</span>
            </button>
          )}
        </div>

        {/* Model & Finish Popover anchored cleanly above entire toolbar */}
        <AnimatePresence>
          {isCustomizerOpen && (
            <motion.div
              ref={customizerPanelRef}
              id="laptop-customizer-panel"
              role="region"
              aria-label="Hardware model and finish"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              className="rpg-window absolute right-3 bottom-full left-3 z-40 mx-auto mb-2 max-h-[min(22rem,calc(100dvh-10rem))] max-w-[20rem] overflow-y-auto p-3.5 sm:right-6 sm:left-auto sm:mx-0 sm:w-80"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-[var(--ink-primary)]">
                  Hardware model
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomizerOpen(false);
                    customizerTriggerRef.current?.focus();
                  }}
                  aria-label="Close hardware customizer"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--border-inner)] bg-[var(--bg-window-alt)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-frame)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {(Object.keys(LAPTOP_BRANDS) as LaptopBrandId[]).map((id) => {
                  const item = LAPTOP_BRANDS[id];
                  const selected = brand === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setBrand(id);
                        setColorwayId(item.colorways[0].id);
                      }}
                      className={`min-h-[44px] cursor-pointer rounded-[3px] border px-2.5 py-2 text-left transition-colors ${
                        selected
                          ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-solid)] text-[#faf3e6]'
                          : 'border-[var(--border-inner)] bg-[var(--bg-window-alt)] text-[var(--ink-primary)] hover:border-[var(--border-frame)]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{item.name}</div>
                      <div
                        className={`text-xs ${
                          selected
                            ? 'text-[#f3e4d0]'
                            : 'text-[var(--ink-secondary)]'
                        }`}
                      >
                        {item.tagline}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 border-t border-[var(--border-inner)] pt-2.5">
                <div className="mb-2 flex items-center justify-between text-xs text-[var(--ink-secondary)]">
                  <span>Finish</span>
                  <span className="font-medium text-[var(--ink-primary)]">
                    {activeColorway.name}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeBrand.colorways.map((cw) => {
                    const selected = activeColorway.id === cw.id;
                    return (
                      <button
                        key={cw.id}
                        type="button"
                        title={cw.name}
                        aria-label={`${activeBrand.name} finish ${cw.name}`}
                        aria-pressed={selected}
                        onClick={() => setColorwayId(cw.id)}
                        className={`h-8 w-8 cursor-pointer rounded-xs border transition-colors ${
                          selected
                            ? 'border-2 border-[var(--accent-gold)] ring-2 ring-[var(--accent-crimson-solid)]'
                            : 'border-[var(--border-inner)] hover:border-[var(--border-frame)]'
                        }`}
                        style={{ background: cw.swatch }}
                      />
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
