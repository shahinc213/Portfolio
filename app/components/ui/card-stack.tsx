"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SquareArrowOutUpRight, X } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import Link from "next/link";

function cn(...classes: Array<string | undefined | null | false>) {
  return classes.filter(Boolean).join(" ");
}

export type CardStackItem = {
  id: string | number;
  title: string;
  description?: string;
  fullDescription?: string;
  tech?: string[];
  imageSrc?: string;
  href?: string;
  github?: string;
  ctaLabel?: string;
  tag?: string;
};

export type CardStackProps<T extends CardStackItem> = {
  items: T[];
  initialIndex?: number;
  maxVisible?: number;
  cardWidth?: number;
  cardHeight?: number;
  overlap?: number;
  spreadDeg?: number;
  perspectivePx?: number;
  depthPx?: number;
  tiltXDeg?: number;
  activeLiftPx?: number;
  activeScale?: number;
  inactiveScale?: number;
  springStiffness?: number;
  springDamping?: number;
  loop?: boolean;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;
  showDots?: boolean;
  className?: string;
  onChangeIndex?: (index: number, item: T) => void;
  renderCard?: (item: T, state: { active: boolean }) => React.ReactNode;
};

function wrapIndex(n: number, len: number) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

function signedOffset(i: number, active: number, len: number, loop: boolean) {
  const raw = i - active;
  if (!loop || len <= 1) return raw;
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

export function CardStack<T extends CardStackItem>({
  items,
  initialIndex = 0,
  maxVisible = 7,
  cardWidth: propCardWidth = 520,
  cardHeight: propCardHeight = 320,
  overlap = 0.48,
  spreadDeg = 48,
  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,
  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,
  springStiffness = 280,
  springDamping = 28,
  loop = true,
  autoAdvance = false,
  intervalMs = 2800,
  pauseOnHover = true,
  showDots = true,
  className,
  onChangeIndex,
  renderCard,
}: CardStackProps<T>) {
  const reduceMotion = useReducedMotion();
  const len = items.length;

  const [active, setActive] = React.useState(() => wrapIndex(initialIndex, len));
  const [hovering, setHovering] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<T | null>(null);

  // Responsive measurements
  const [windowWidth, setWindowWidth] = React.useState(1200);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth < 1024 && windowWidth >= 640;

  const cardWidth = isMobile
    ? Math.min(windowWidth - 40, 380)
    : isTablet
    ? 460
    : propCardWidth;

  const cardHeight = isMobile ? 385 : propCardHeight;

  React.useEffect(() => { setActive((a) => wrapIndex(a, len)); }, [len]);
  React.useEffect(() => { if (!len) return; onChangeIndex?.(active, items[active]!); }, [active]);

  // Lock body scroll when modal open
  React.useEffect(() => {
    document.body.style.overflow = selectedItem ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedItem]);

  const maxOffset = Math.max(0, Math.floor(maxVisible / 2));
  const cardSpacing = Math.max(10, Math.round(cardWidth * (1 - overlap)));
  const stepDeg = maxOffset > 0 ? spreadDeg / maxOffset : 0;

  const canGoPrev = loop || active > 0;
  const canGoNext = loop || active < len - 1;

  const prev = React.useCallback(() => {
    if (!len || !canGoPrev) return;
    setActive((a) => wrapIndex(a - 1, len));
  }, [canGoPrev, len]);

  const next = React.useCallback(() => {
    if (!len || !canGoNext) return;
    setActive((a) => wrapIndex(a + 1, len));
  }, [canGoNext, len]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  React.useEffect(() => {
    if (!autoAdvance || reduceMotion || !len || (pauseOnHover && hovering) || selectedItem) return;
    const id = window.setInterval(() => { if (loop || active < len - 1) next(); }, Math.max(700, intervalMs));
    return () => window.clearInterval(id);
  }, [autoAdvance, intervalMs, hovering, pauseOnHover, reduceMotion, len, loop, active, next, selectedItem]);

  if (!len) return null;

  // Navbar is ~80px tall (fixed, top: 1.5rem + padding). Modal starts below it.
  const NAVBAR_H = 100;

  const selectedIndex = selectedItem ? items.findIndex(i => i.id === selectedItem.id) : 0;
  const palettes = [
    { main: '#00f2fe', mainRgb: '0,242,254', grad: 'linear-gradient(90deg,#00f2fe,#4facfe)' },
    { main: '#a855f7', mainRgb: '168,85,247', grad: 'linear-gradient(90deg,#a855f7,#f43f5e)' },
    { main: '#4facfe', mainRgb: '79,172,254', grad: 'linear-gradient(90deg,#4facfe,#00f2fe)' },
    { main: '#fee140', mainRgb: '254,225,64', grad: 'linear-gradient(90deg,#fee140,#fa709a)' },
    { main: '#00f2fe', mainRgb: '0,242,254', grad: 'linear-gradient(90deg,#00f2fe,#fa709a)' },
  ];
  const modalTheme = palettes[Math.max(0, selectedIndex) % palettes.length];

  return (
    <>
      <div
        className={cn("w-full relative z-10", className)}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <div
          className="relative w-full flex justify-center items-center"
          style={{ height: Math.max(380, cardHeight + 80) }}
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <div className="absolute inset-0 flex items-end justify-center" style={{ perspective: `${perspectivePx}px` }}>
            <AnimatePresence initial={false}>
              {items.map((item, i) => {
                const off = signedOffset(i, active, len, loop);
                const abs = Math.abs(off);
                if (abs > maxOffset) return null;

                const isActive = off === 0;
                const scale = isActive ? activeScale : inactiveScale;
                const lift = isActive ? -activeLiftPx : 0;
                const rotateZ = off * stepDeg;
                const x = off * cardSpacing;
                const y = abs * 10;
                const z = -abs * depthPx;
                const zIndex = 100 - abs;

                const dragProps = isActive ? {
                  drag: "x" as const,
                  dragConstraints: { left: 0, right: 0 },
                  dragElastic: 0.18,
                  onDragEnd: (_e: any, info: { offset: { x: number }; velocity: { x: number } }) => {
                    if (reduceMotion) return;
                    const t = info.offset.x, v = info.velocity.x;
                    const th = Math.min(160, cardWidth * 0.22);
                    if (t > th || v > 650) prev();
                    else if (t < -th || v < -650) next();
                  },
                } : {};

                return (
                  <motion.div
                    key={item.id}
                    className={cn("absolute bottom-0 overflow-hidden will-change-transform select-none", isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer")}
                    style={{
                      width: cardWidth, height: cardHeight, zIndex,
                      borderRadius: '18px',
                      transformStyle: "preserve-3d",
                      border: isActive ? '1px solid rgba(0,242,254,0.25)' : '1px solid rgba(255,255,255,0.07)',
                      boxShadow: isActive
                        ? '0 0 0 1px rgba(0,242,254,0.1), 0 30px 60px rgba(0,0,0,0.9), 0 0 50px rgba(0,242,254,0.12)'
                        : '0 10px 30px rgba(0,0,0,0.6)',
                    }}
                    initial={reduceMotion ? false : { opacity: 0, y: y + 40, x, rotateZ, rotateX: tiltXDeg, scale }}
                    animate={{ opacity: 1, x, y: y + lift, rotateZ, rotateX: isActive ? 0 : tiltXDeg, scale }}
                    transition={{ type: "spring", stiffness: springStiffness, damping: springDamping }}
                    onClick={() => { if (isActive) setSelectedItem(item); else setActive(i); }}
                    {...dragProps}
                  >
                    <div className="h-full w-full" style={{ transform: `translateZ(${z}px)`, transformStyle: "preserve-3d" }}>
                      {renderCard ? renderCard(item, { active: isActive }) : <DefaultFanCard item={item} active={isActive} index={i} />}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Dots */}
        {showDots && (
          <div className="mt-8 flex items-center justify-center">
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '0.5rem 1rem', borderRadius: '99px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              {items.map((it, idx) => (
                <button
                  key={it.id}
                  onClick={() => setActive(idx)}
                  style={{
                    height: '6px', borderRadius: '99px', border: 'none', cursor: 'pointer', padding: 0, transition: 'all 0.3s ease',
                    width: idx === active ? '24px' : '6px',
                    background: idx === active ? 'linear-gradient(90deg,#00f2fe,#4facfe)' : 'rgba(255,255,255,0.15)',
                    boxShadow: idx === active ? '0 0 8px rgba(0,242,254,0.5)' : 'none',
                  }}
                  aria-label={`Go to ${it.title}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Modal ── stays below navbar, never overlaps it */}
      <AnimatePresence>
        {selectedItem && (
          <div
            style={{
              position: 'fixed', inset: 0, zIndex: 999,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              paddingTop: `${NAVBAR_H}px`, paddingBottom: '1.5rem',
              paddingLeft: '1rem', paddingRight: '1rem',
            }}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedItem(null)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(3,3,5,0.85)', backdropFilter: 'blur(20px)', zIndex: 0 }}
            />

            {/* Overlapping Top-Image Panel */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              style={{
                position: 'relative', zIndex: 1,
                width: '100%', maxWidth: '760px',
                maxHeight: 'calc(100vh - 120px)',
                borderRadius: '24px',
                background: '#09090e',
                border: `1px solid rgba(${modalTheme.mainRgb},0.2)`,
                boxShadow: `0 0 0 1px rgba(${modalTheme.mainRgb},0.08), 0 50px 100px rgba(0,0,0,0.95)`,
                overflowY: 'auto',
                overflowX: 'hidden',
                display: 'flex', flexDirection: 'column',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  position: 'absolute', top: '1.2rem', right: '1.2rem', zIndex: 50,
                  width: '38px', height: '38px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(3,3,5,0.4)', border: '1px solid rgba(255,255,255,0.1)',
                  cursor: 'pointer', color: '#8892b0', transition: 'all 0.2s', backdropFilter: 'blur(8px)'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = `rgba(${modalTheme.mainRgb},0.2)`; e.currentTarget.style.color = modalTheme.main; e.currentTarget.style.borderColor = `rgba(${modalTheme.mainRgb},0.4)`; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(3,3,5,0.4)'; e.currentTarget.style.color = '#8892b0'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              >
                <X size={18} strokeWidth={2.5} />
              </button>

              {/* Top Hero Image Area */}
              <div style={{ position: 'relative', width: '100%', height: '340px', background: '#07070d', flexShrink: 0 }}>
                {selectedItem.imageSrc ? (
                  <img src={selectedItem.imageSrc} alt={selectedItem.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: 0.85 }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: '#12121e' }} />
                )}
                {/* Vignette/Gradient fades down to #09090e to blend with content below */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #09090e 0%, rgba(9,9,14,0.4) 40%, transparent 100%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, rgba(${modalTheme.mainRgb},0.2) 0%, transparent 50%)`, pointerEvents: 'none' }} />
              </div>

              {/* Overlapping Content Container */}
              <div style={{ 
                position: 'relative',
                marginTop: '-80px', // Pulled up to overlap the image!
                padding: '3rem 3.5rem 3.5rem 3.5rem',
                zIndex: 10,
                display: 'flex', flexDirection: 'column',
              }}>
                
                {/* Title */}
                <h3 style={{ margin: '0 0 0.8rem 0', fontSize: '2.5rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
                  {selectedItem.title}
                </h3>
                
                {/* Short Description */}
                {selectedItem.description && (
                  <p style={{ margin: '0 0 1.5rem 0', fontSize: '1.15rem', color: '#cbd5e1', fontWeight: 600, letterSpacing: '-0.01em' }}>
                    {selectedItem.description}
                  </p>
                )}

                <div style={{ width: '100%', height: '1px', background: `linear-gradient(90deg, rgba(${modalTheme.mainRgb},0.3), transparent)`, marginBottom: '1.5rem' }} />

                {/* Full Description */}
                {selectedItem.fullDescription && (
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#a0aec0', marginBottom: '2.5rem', fontWeight: 400 }}>
                    {selectedItem.fullDescription}
                  </p>
                )}

                {/* Tags */}
                {selectedItem.tech && selectedItem.tech.length > 0 && (
                  <div style={{ marginBottom: '2.5rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {selectedItem.tech.map((t, i) => (
                        <span key={i} style={{
                          fontSize: '0.75rem', fontWeight: 700, padding: '0.4rem 0.9rem', borderRadius: '8px',
                          background: `rgba(${modalTheme.mainRgb},0.08)`, border: `1px solid rgba(${modalTheme.mainRgb},0.2)`,
                          color: '#e2e8f0', letterSpacing: '0.04em', textTransform: 'uppercase'
                        }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA Buttons */}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: 'auto' }}>
                  {selectedItem.github && (
                    <Link href={selectedItem.github} target="_blank" rel="noreferrer"
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.8rem 1.6rem', borderRadius: '12px',
                        background: modalTheme.grad,
                        color: '#030305', fontSize: '0.85rem', fontWeight: 900,
                        letterSpacing: '0.06em', textDecoration: 'none', textTransform: 'uppercase',
                        boxShadow: `0 8px 25px rgba(${modalTheme.mainRgb},0.35)`,
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 12px 30px rgba(${modalTheme.mainRgb},0.5)`; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 8px 25px rgba(${modalTheme.mainRgb},0.35)`; }}
                    >
                      <FiGithub size={18} /> Source Code
                    </Link>
                  )}
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Fan Card Face ─────────────────────────────────────────────────────── */
function DefaultFanCard({ item, active, index }: { item: CardStackItem; active: boolean; index?: number }) {
  const idx = index !== undefined ? index : 0;
  const palettes = [
    { main: '#00f2fe', mainRgb: '0,242,254', grad: 'linear-gradient(90deg,#00f2fe,#4facfe)' }, // Cyan to Purple
    { main: '#a855f7', mainRgb: '168,85,247', grad: 'linear-gradient(90deg,#a855f7,#f43f5e)' }, // Purple to Rose
    { main: '#4facfe', mainRgb: '79,172,254', grad: 'linear-gradient(90deg,#4facfe,#00f2fe)' }, // Purple to Cyan
    { main: '#fee140', mainRgb: '254,225,64', grad: 'linear-gradient(90deg,#fee140,#fa709a)' }, // Hot to Pink
    { main: '#00f2fe', mainRgb: '0,242,254', grad: 'linear-gradient(90deg,#00f2fe,#fa709a)' }, // Cyan to Pink
  ];
  const theme = palettes[idx % palettes.length];

  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    setIsMobile(window.innerWidth < 640);
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [hovered, setHovered] = React.useState(false);

  // Determine category text (e.g. from the first tech tag or custom)
  const categoryText = item.tech && item.tech.length > 0 ? item.tech[0] : "DEVELOPMENT";
  const numStr = (idx + 1).toString().padStart(2, '0');

  // Desktop horizontal layout
  if (!isMobile) {
    return (
      <div 
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'relative',
          height: '100%',
          width: '100%',
          borderRadius: '18px',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #09090f 0%, #030306 100%)',
          display: 'flex',
          flexDirection: 'row',
          opacity: active ? 1 : 0.35,
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: active 
            ? `inset 0 1px 0 rgba(255,255,255,0.08), 0 0 40px rgba(${theme.mainRgb},0.05)`
            : 'none',
        }}
      >
        {/* Decorative Grid Lines - subtle aesthetic */}
        <div style={{
          position: 'absolute', inset: 0, opacity: active ? 0.03 : 0.01, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }} />

        {/* Top Active indicator bar */}
        {active && (
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
            background: theme.grad,
            boxShadow: `0 2px 15px rgba(${theme.mainRgb},0.5)`,
          }} />
        )}

        {/* LEFT COLUMN: Text Info (56% width) */}
        <div style={{
          flex: 1.25,
          padding: '1.8rem 1.6rem 1.6rem 1.8rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          zIndex: 2,
        }}>
          <div>
            {/* Project Tag / Category */}
            <span style={{
              display: 'block',
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              color: active ? theme.main : 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase',
              transition: 'color 0.3s',
            }}>
              {numStr} // {categoryText}
            </span>

            {/* Title */}
            <h3 style={{
              margin: '0.5rem 0 0 0',
              fontSize: '1.35rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
              color: active ? '#f8fafc' : 'rgba(255,255,255,0.7)',
              transition: 'color 0.3s',
            }}>
              {item.title}
            </h3>

            {/* Description - only show if active or during hover for cleaner aesthetic */}
            {active && item.description && (
              <p style={{
                margin: '0.6rem 0 0 0',
                fontSize: '0.82rem',
                lineHeight: 1.5,
                fontWeight: 300,
                color: '#94a3b8',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}>
                {item.description}
              </p>
            )}
          </div>

          {/* Bottom actions and tags */}
          <div style={{ marginTop: 'auto' }}>
            {active && item.tech && item.tech.length > 0 && (
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                {item.tech.slice(0, 3).map((t, i) => (
                  <span key={i} style={{
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    background: `rgba(${theme.mainRgb},0.08)`,
                    border: `1px solid rgba(${theme.mainRgb},0.2)`,
                    color: '#e2e8f0',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}>
                    {t}
                  </span>
                ))}
                {item.tech.length > 3 && (
                  <span style={{ fontSize: '0.6rem', fontWeight: 600, color: '#64748b', alignSelf: 'center', paddingLeft: '0.2rem' }}>
                    +{item.tech.length - 3}
                  </span>
                )}
              </div>
            )}

            {active && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: '0.72rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: theme.main,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: hovered ? 'translateX(4px)' : 'translateX(0)',
              }}>
                Explore Case Study <span style={{ transition: 'transform 0.3s', transform: hovered ? 'translateX(2px)' : 'translateX(0)' }}>→</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Framed Image (44% width) */}
        <div style={{
          flex: 0.95,
          padding: '1.4rem 1.4rem 1.4rem 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 2,
        }}>
          {/* Subtle colorful backing glow matching theme */}
          {active && (
            <div style={{
              position: 'absolute',
              inset: '1.4rem 1.4rem 1.4rem 0',
              borderRadius: '12px',
              background: `radial-gradient(circle at center, rgba(${theme.mainRgb}, 0.2) 0%, transparent 70%)`,
              filter: 'blur(15px)',
              zIndex: 0,
              pointerEvents: 'none',
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.5s ease',
            }} />
          )}

          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '12px',
            overflow: 'hidden',
            border: active ? `1px solid rgba(${theme.mainRgb}, 0.3)` : '1px solid rgba(255,255,255,0.06)',
            position: 'relative',
            background: '#040408',
            zIndex: 1,
            boxShadow: active ? `0 10px 25px -10px rgba(0,0,0,0.8), 0 0 15px rgba(${theme.mainRgb}, 0.1)` : 'none',
            transition: 'border-color 0.4s ease',
          }}>
            {item.imageSrc ? (
              <img 
                src={item.imageSrc} 
                alt={item.title} 
                draggable={false} 
                loading="eager"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  opacity: active ? 0.9 : 0.45,
                  transform: hovered && active ? 'scale(1.06)' : 'scale(1)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
                }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', background: '#0e0e18' }} />
            )}
          </div>
        </div>

        {/* Ambient Corner indicator */}
        {active && (
          <div style={{
            position: 'absolute', top: '1.4rem', right: '1.4rem', zIndex: 10,
            width: '6px', height: '6px', borderRadius: '50%', background: theme.main,
            boxShadow: `0 0 0 2px rgba(${theme.mainRgb},0.2), 0 0 8px rgba(${theme.mainRgb},0.8)`,
          }} />
        )}
      </div>
    );
  }

  // Mobile vertical layout (isMobile === true)
  return (
    <div 
      style={{
        position: 'relative',
        height: '100%',
        width: '100%',
        borderRadius: '18px',
        overflow: 'hidden',
        background: 'linear-gradient(to bottom, #09090f 0%, #030306 100%)',
        display: 'flex',
        flexDirection: 'column',
        opacity: active ? 1 : 0.35,
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: active 
          ? `inset 0 1px 0 rgba(255,255,255,0.08), 0 15px 30px rgba(0,0,0,0.8)`
          : 'none',
      }}
    >
      {/* Top Active indicator bar */}
      {active && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
          background: theme.grad,
          boxShadow: `0 2px 10px rgba(${theme.mainRgb},0.5)`,
          zIndex: 10,
        }} />
      )}

      {/* TOP PORTION: Image Frame (42% height) */}
      <div style={{
        height: '42%',
        width: '100%',
        padding: '0.8rem 0.8rem 0.4rem 0.8rem',
        position: 'relative',
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '12px',
          overflow: 'hidden',
          border: active ? `1px solid rgba(${theme.mainRgb}, 0.25)` : '1px solid rgba(255,255,255,0.06)',
          position: 'relative',
          background: '#040408',
        }}>
          {item.imageSrc ? (
            <img 
              src={item.imageSrc} 
              alt={item.title} 
              draggable={false} 
              loading="eager"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                opacity: active ? 0.85 : 0.4,
              }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', background: '#0e0e18' }} />
          )}
        </div>
      </div>

      {/* BOTTOM PORTION: Details (58% height) */}
      <div style={{
        height: '58%',
        width: '100%',
        padding: '0.6rem 1rem 1rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}>
        <div>
          {/* Index & Category */}
          <span style={{
            display: 'block',
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: active ? theme.main : 'rgba(255,255,255,0.4)',
            textTransform: 'uppercase',
          }}>
            {numStr} // {categoryText}
          </span>

          {/* Title */}
          <h3 style={{
            margin: '0.2rem 0 0 0',
            fontSize: '1.05rem',
            fontWeight: 800,
            letterSpacing: '-0.015em',
            color: active ? '#f8fafc' : 'rgba(255,255,255,0.7)',
          }}>
            {item.title}
          </h3>

          {/* Short Description */}
          {active && item.description && (
            <p style={{
              margin: '0.35rem 0 0 0',
              fontSize: '0.75rem',
              lineHeight: 1.4,
              fontWeight: 300,
              color: '#94a3b8',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}>
              {item.description}
            </p>
          )}
        </div>

        {/* Bottom tags & actions */}
        <div>
          {active && item.tech && item.tech.length > 0 && (
            <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              {item.tech.slice(0, 2).map((t, i) => (
                <span key={i} style={{
                  fontSize: '0.55rem',
                  fontWeight: 700,
                  padding: '0.15rem 0.45rem',
                  borderRadius: '3px',
                  background: `rgba(${theme.mainRgb},0.08)`,
                  border: `1px solid rgba(${theme.mainRgb},0.15)`,
                  color: '#e2e8f0',
                  textTransform: 'uppercase',
                }}>
                  {t}
                </span>
              ))}
              {item.tech.length > 2 && (
                <span style={{ fontSize: '0.55rem', fontWeight: 600, color: '#64748b', alignSelf: 'center' }}>
                  +{item.tech.length - 2}
                </span>
              )}
            </div>
          )}

          {active && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.2rem',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: theme.main,
            }}>
              Explore Case Study <span>→</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
