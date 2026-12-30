/**
 * Hero.jsx — Project NOVA Section Component
 *
 * Cinematic AI Operating System Hero Section.
 * Redesigned for maximum Awwwards-level visual impact and usability.
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { FiCheckCircle, FiActivity, FiDatabase, FiShield } from 'react-icons/fi';

import { SITE_CONFIG } from '../../../constants/config';
import { HERO_ROLES, HERO_TAGLINE } from './Hero.constants';
import {
  createHeroTimeline,
  addParallaxEffect,
  addScrollExitEffect,
} from './HeroAnimations';

/* ── ROLE ROTATOR ────────────────────────────────────────────────── */
function RoleRotator({ active }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (active) setTyping(true);
  }, [active]);

  useEffect(() => {
    if (!typing) return;
    const role = HERO_ROLES[currentIndex];
    let charIdx = 0;
    let timeoutId;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDisplayed('');

    function typeChar() {
      if (charIdx < role.length) {
        setDisplayed(role.slice(0, charIdx + 1));
        charIdx++;
        timeoutId = setTimeout(typeChar, 55);
      } else {
        timeoutId = setTimeout(eraseChar, 2200);
      }
    }

    function eraseChar() {
      if (charIdx > 0) {
        setDisplayed(role.slice(0, charIdx - 1));
        charIdx--;
        timeoutId = setTimeout(eraseChar, 30);
      } else {
        setCurrentIndex((prev) => (prev + 1) % HERO_ROLES.length);
      }
    }

    timeoutId = setTimeout(typeChar, 80);
    return () => clearTimeout(timeoutId);
  }, [currentIndex, typing]);

  return (
    <span className="inline-flex items-center text-primary font-semibold">
      <span>{displayed}</span>
      {active && (
        <span
          className="inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle animate-cursor-blink"
          aria-hidden="true"
        />
      )}
      {!active && <span>{HERO_ROLES[0]}</span>}
    </span>
  );
}

/* ── FUTURISTIC SCROLL INDICATOR ─────────────────────────────────── */
function FuturisticScrollIndicator() {
  return (
    <a
      href="#about"
      className="group inline-flex items-center focus-visible:outline-none"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <span className="font-mono text-[10px] md:text-[11px] tracking-[0.26em] uppercase text-text-tertiary/80 group-hover:text-primary transition-colors duration-300">
        Scroll to Explore
      </span>
    </a>
  );
}

/* ── LEFT COLUMN: TYPOGRAPHY ─────────────────────────────────────── */
function HeroContent({
  nameRef,
  taglineRef,
  rolesRef,
  scrollRef,
  rolesActive,
}) {
  return (
    <div className="flex flex-col items-start justify-center h-full text-left pt-16 lg:pt-6 relative z-20 w-full pr-0 lg:pr-8">
      <div
        ref={rolesRef}
        className="opacity-0 font-mono text-[11px] md:text-xs text-primary/90 tracking-[0.28em] uppercase mb-7 flex items-center gap-4"
      >
        <span className="w-10 h-px bg-primary/50" />
        System Initialized
      </div>

      <h1
        ref={nameRef}
        className="opacity-0 font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[104px] xl:text-[124px] leading-[1.02] tracking-[-0.03em] text-text-primary will-change-transform drop-shadow-2xl mb-10"
      >
        {SITE_CONFIG.name.split(' ').map((word, i) => (
          <span key={i} className="block">{word}</span>
        ))}
      </h1>

      <div
        className="opacity-0 font-mono text-lg md:text-2xl lg:text-[26px] tracking-[0.06em] text-text-tertiary h-9 flex items-center gap-3 mb-6"
        style={{ opacity: rolesActive ? 1 : 0, transition: 'opacity 0.5s ease' }}
      >
        <span>I am a</span>
        <RoleRotator active={rolesActive} />
      </div>

      <p
        ref={taglineRef}
        className="opacity-0 font-body text-base md:text-lg lg:text-[21px] text-text-secondary/90 tracking-[0.01em] leading-relaxed max-w-xl"
      >
        {HERO_TAGLINE}
      </p>

      <div
        ref={scrollRef}
        className="opacity-0 absolute bottom-8 left-0"
      >
        <FuturisticScrollIndicator />
      </div>
    </div>
  );
}

/* ── RIGHT COLUMN: AI CONTAINMENT CHAMBER & PORTRAIT ─────────────── */
function HeroPortrait({ portraitRef, portraitWrapperRef, hudRefs, coreRefs }) {
  const registerHud = (i) => (el) => { if (hudRefs.current) hudRefs.current[i] = el; };
  const registerCore = (i) => (el) => { if (coreRefs.current) coreRefs.current[i] = el; };

  return (
    <div className="relative w-full h-full flex items-center justify-center lg:justify-end pointer-events-none perspective-1000 z-10 pt-14 lg:pt-16 pb-8 lg:pr-8 xl:pr-14">

      <div
        ref={portraitWrapperRef}
        className="relative w-[360px] xl:w-[410px] h-[72vh] max-h-[600px] min-h-[470px] will-change-transform transform-style-3d flex items-center justify-center"
      >
        {/* ── AI CORE (Behind Portrait) ── */}
        <div className="absolute inset-0 flex items-center justify-center -translate-z-[80px] pointer-events-none">
          {/* Subtle Orbital Rings */}
          <div
            ref={registerCore(0)}
            className="absolute top-1/2 left-1/2 w-[145%] aspect-square rounded-full border border-primary/10 bg-primary/[0.02] animate-spin-slow-reverse"
          />
          <div
            ref={registerCore(1)}
            className="absolute top-1/2 left-1/2 w-[175%] aspect-square rounded-full border border-dashed border-primary/15 animate-spin-slow"
          />
          <div
            ref={registerCore(2)}
            className="absolute top-1/2 left-1/2 w-[110%] aspect-square rounded-full bg-secondary/[0.06] blur-[80px]"
          />
          <div
            ref={registerCore(3)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] bg-[radial-gradient(circle,rgba(0,229,255,0.28)_1px,transparent_1px)] bg-[length:34px_34px] opacity-20 rounded-full"
          />
          <div
            ref={registerCore(4)}
            className="absolute w-[95%] h-[95%] rounded-full bg-primary/10 blur-[60px] animate-pulse-slow"
          />
        </div>

        {/* ── AI CONTAINMENT CHAMBER (Tall Glass Card) ── */}
        <div
          ref={portraitRef}
          className="relative w-full h-full translate-z-[0px] flex items-end justify-center"
        >
          {/* Outer Glass Card Shell */}
          <div
            className="absolute inset-0 rounded-[36px] border border-primary/45 backdrop-blur-md overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(4, 16, 29, 0.50) 0%, rgba(5, 24, 41, 0.42) 55%, rgba(10, 62, 79, 0.65) 100%)',
              boxShadow:
                'inset 0 0 60px rgba(0, 229, 255, 0.12), inset 0 -40px 80px rgba(0, 229, 255, 0.14), 0 0 28px rgba(0, 229, 255, 0.22), 0 0 70px rgba(0, 229, 255, 0.10)',
            }}
          >
            {/* Scanline Texture inside chamber */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)',
              }}
            />
            {/* Ambient Bottom Glow */}
            <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-primary/20 via-primary/5 to-transparent pointer-events-none" />
            {/* Subtle Top Rim Highlight */}
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
          </div>

          {/* PORTRAIT IMAGE (explicit inline sizing to avoid unlayered globals.css img rules) */}
          <img
            src="/assets/images/portrait.png"
            alt="Abhijeet Kushwaha"
            className="relative z-10 pointer-events-none select-none"
            style={{
              width: '100%',
              height: 'auto',
              maxWidth: 'none',
              objectFit: 'contain',
              marginBottom: '2%',
              filter: 'contrast(1.06) brightness(1.06) saturate(1.08)',
              maskImage: 'linear-gradient(to bottom, #000 82%, transparent 96%)',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 96%)',
            }}
          />
        </div>

        {/* ── FLOATING HUD PILLS (Locked to card corners/edges) ── */}
        <div
          ref={registerHud(0)}
          className="opacity-0 absolute top-[2.5%] -right-[8%] xl:-right-[14%] px-4 py-2 bg-[#040d1a]/80 backdrop-blur-md border border-white/10 rounded-full translate-z-[80px] shadow-[0_8px_28px_rgba(0,0,0,0.45),0_0_20px_rgba(20,241,149,0.12)] flex items-center gap-2.5 whitespace-nowrap animate-[float_10s_ease-in-out_infinite]"
        >
          <FiCheckCircle className="text-success text-sm shrink-0" />
          <span className="font-mono text-[10px] text-text-primary uppercase tracking-[0.16em]">Identity Verified</span>
        </div>

        <div
          ref={registerHud(1)}
          className="opacity-0 absolute top-[35%] -left-[24%] xl:-left-[30%] px-4 py-2 bg-[#040d1a]/80 backdrop-blur-md border border-white/10 rounded-full translate-z-[110px] shadow-[0_8px_28px_rgba(0,0,0,0.45),0_0_20px_rgba(0,229,255,0.14)] flex items-center gap-2.5 whitespace-nowrap animate-[float_12s_ease-in-out_infinite_reverse]"
        >
          <FiActivity className="text-primary text-sm shrink-0" />
          <span className="font-mono text-[10px] text-text-primary uppercase tracking-[0.16em]">Frontend Systems Online</span>
        </div>

        <div
          ref={registerHud(2)}
          className="opacity-0 absolute bottom-[15%] -right-[14%] xl:-right-[20%] px-4 py-2 bg-[#040d1a]/80 backdrop-blur-md border border-white/10 rounded-full translate-z-[70px] shadow-[0_8px_28px_rgba(0,0,0,0.45),0_0_20px_rgba(124,58,237,0.16)] flex items-center gap-2.5 whitespace-nowrap animate-[float_8s_ease-in-out_infinite]"
        >
          <FiDatabase className="text-secondary text-sm shrink-0" />
          <span className="font-mono text-[10px] text-text-primary uppercase tracking-[0.16em]">MMMUT Database Linked</span>
        </div>

        <div
          ref={registerHud(3)}
          className="opacity-0 absolute -bottom-[10%] -left-[8%] xl:-left-[12%] px-4 py-2 bg-[#040d1a]/80 backdrop-blur-md border border-white/10 rounded-full translate-z-[100px] shadow-[0_8px_28px_rgba(0,0,0,0.45),0_0_20px_rgba(250,204,21,0.14)] flex items-center gap-2.5 whitespace-nowrap animate-[float_11s_ease-in-out_infinite]"
        >
          <FiShield className="text-warning text-sm shrink-0" />
          <span className="font-mono text-[10px] text-text-primary uppercase tracking-[0.16em]">Mission Ready</span>
        </div>

      </div>
    </div>
  );
}

/* ── HERO SECTION (MAIN EXPORT) ──────────────────────────────────── */
export default function Hero({ isLoaded = false }) {
  const [rolesActive, setRolesActive] = useState(false);

  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const portraitWrapperRef = useRef(null);
  const portraitRef = useRef(null);

  const nameRef = useRef(null);
  const taglineRef = useRef(null);
  const rolesRef = useRef(null);
  const scrollRef = useRef(null);
  const timelineRef = useRef(null);

  const hudRefs = useRef([]);
  const coreRefs = useRef([]);

  const handleRolesStart = useCallback(() => {
    setRolesActive(true);
  }, []);

  /* GSAP Timeline */
  useEffect(() => {
    if (!isLoaded) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      [nameRef, taglineRef, rolesRef, scrollRef, portraitRef].forEach(ref => {
        if (ref.current) ref.current.style.opacity = '1';
      });
      hudRefs.current.forEach(el => { if (el) el.style.opacity = '1'; });
      coreRefs.current.forEach(el => { if (el) el.style.opacity = '1'; });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRolesActive(true);
      return;
    }

    const tl = createHeroTimeline({
      nameEl: nameRef.current,
      taglineEl: taglineRef.current,
      rolesEl: rolesRef.current,
      scrollEl: scrollRef.current,
      portraitEl: portraitRef.current,
      hudEls: hudRefs.current.filter(Boolean),
      coreEls: coreRefs.current.filter(Boolean),
    }, handleRolesStart);

    timelineRef.current = tl;
    tl.play();

    return () => tl.kill();
  }, [isLoaded, handleRolesStart]);

  /* 3D Mouse Parallax */
  useEffect(() => {
    if (!isLoaded || !portraitWrapperRef.current) return;
    const cleanup = addParallaxEffect(portraitWrapperRef.current);
    return cleanup;
  }, [isLoaded]);

  /* Scroll Exit Effect */
  useEffect(() => {
    if (!isLoaded) return;
    const cleanup = addScrollExitEffect(heroRef.current, contentRef.current);
    return cleanup;
  }, [isLoaded]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Hero — Chapter One: System Initialization"
      className="relative w-full min-h-screen h-[100vh] flex items-center justify-center overflow-hidden bg-transparent"
    >
      <div className="w-full max-w-[1440px] mx-auto relative z-10 h-full flex items-center px-6 sm:px-10 lg:px-16 xl:px-20">
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full h-full items-center">

          {/* Left Column */}
          <div className="lg:col-span-6 h-full flex items-center justify-start">
            <HeroContent
              nameRef={nameRef}
              taglineRef={taglineRef}
              rolesRef={rolesRef}
              scrollRef={scrollRef}
              rolesActive={rolesActive}
            />
          </div>

          {/* Right Column */}
          <div className="hidden lg:flex lg:col-span-6 h-full items-center justify-end">
            <HeroPortrait
              portraitRef={portraitRef}
              portraitWrapperRef={portraitWrapperRef}
              hudRefs={hudRefs}
              coreRefs={coreRefs}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
