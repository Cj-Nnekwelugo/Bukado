import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Icon, BrandMark } from './Icons';
import { business, photos } from '../data';
import { container, eyebrow, button } from '../ui';
import { heroLineVariants, hoverLift, revealVariants, staggerVariants, tapPress } from '../motion';

export function Brand() {
  return <motion.a href="#top" aria-label="Bukado Automobile Electrical home"
    whileHover={{ scale: 1.02 }} whileTap={tapPress}
    className="inline-flex min-w-0 items-center gap-2.5 rounded-lg  px-3 py-2 text-white transition hover:border-white/40 hover:bg-white/[.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/15">
      <BrandMark />
    </span>
    <span className="min-w-0 leading-none">
      <strong className="block text-[23px] font-black tracking-[-0.055em]">BUKADO</strong>
      <small className="mt-0.5 block text-[8px] font-semibold uppercase tracking-[0.12em] text-white/75">Automobile Electrical</small>
    </span>
  </motion.a>;
}

const links = [['About', 'about'], ['Services', 'services'], ['Why Bukado', 'why'], ['Contact', 'contact']];

export function Header() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    function onKey(event) { if (event.key === 'Escape') setOpen(false); }
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const onBreakpointChange = event => {
      setIsMobile(event.matches);
      if (!event.matches) setOpen(false);
    };

    document.addEventListener('keydown', onKey);
    mobileQuery.addEventListener('change', onBreakpointChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mobileQuery.removeEventListener('change', onBreakpointChange);
    };
  }, []);
  return <header className="sticky top-0 z-30 border-b border-white/15 bg-[#0d0d0d]/70 text-white backdrop-blur-xl">
    <div className={container + ' flex min-h-[72px] items-center justify-between gap-4'}>
      <Brand />
      <motion.button type="button" whileTap={tapPress} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:hidden"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        <span aria-hidden="true" className="flex w-[18px] flex-col gap-1">
          <span className={'h-px w-full bg-current transition ' + (open ? 'translate-y-[5px] rotate-45' : '')} />
          <span className={'h-px w-full bg-current transition ' + (open ? 'opacity-0' : '')} />
          <span className={'h-px w-full bg-current transition ' + (open ? '-translate-y-[5px] -rotate-45' : '')} />
        </span>
      </motion.button>
      <nav id="nav" aria-label="Main navigation" className={
        (open ? 'flex' : 'hidden') + ' absolute left-0 right-0 top-full flex-col gap-1 border-b border-white/15 bg-[#0d0d0d]/85 px-5 py-4 shadow-xl backdrop-blur-xl md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none'
      }>
        <motion.div variants={staggerVariants} initial={false}
          className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6"
          animate={isMobile ? (open ? 'visible' : 'hidden') : 'visible'}>
          {links.map(([label, id]) => <motion.a key={id} href={'#' + id} onClick={() => setOpen(false)}
            variants={revealVariants} whileHover={hoverLift} whileTap={tapPress}
            className={'rounded-md text-sm font-semibold transition ' + (id === 'contact'
              ? 'inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-white bg-white px-5 py-3 text-ink shadow-sm transition hover:border-fog hover:bg-fog focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:w-auto md:py-2.5'
              : 'px-3 py-3 text-white/75 hover:bg-white/[.06] hover:text-white md:py-2')}>
            {label}{id === 'contact' && ' ↗'}
          </motion.a>)}
        </motion.div>
      </nav>
    </div>
  </header>;
}

export function Hero() {
  const [active, setActive] = useState(0);
  const hero = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ['start end', 'end start']
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const step = direction => setActive(i => (i + direction + photos.length) % photos.length);

  return <section ref={hero} className="relative isolate min-h-[560px] overflow-hidden bg-[#111111] text-white sm:min-h-[620px] lg:min-h-[680px]" aria-label="Automotive electrical introduction">
    <motion.div style={{ y: shouldReduceMotion ? 0 : imageY, scale: 1.1 }}
      className="absolute inset-[-44px] will-change-transform">
      {photos.map((photo, i) => <img key={photo.src} src={photo.src} alt=""
        className={'absolute inset-y-0 right-0 h-full w-full object-cover grayscale transition-opacity duration-700 lg:w-[68%] ' +
          (i === active ? 'opacity-100' : 'opacity-0')} />)}
    </motion.div>
    <div className="absolute inset-0 bg-[linear-gradient(90deg,#111111_0%,#111111_44%,rgba(17,17,17,.72)_62%,rgba(17,17,17,.18)_100%)]" />
    <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.09)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.09)_1px,transparent_1px)] [background-size:92px_92px]" />
    <div className={container + ' relative z-10 flex min-h-[560px] items-center py-14 pb-28 sm:min-h-[620px] lg:min-h-[680px] lg:py-16'}>
      <motion.div variants={staggerVariants} initial="hidden" animate="visible"
        className="w-full max-w-[590px]">
        <motion.p variants={revealVariants} className={eyebrow + ' mb-7 flex items-center gap-3 text-white/70'}>
          <span className="h-2 w-2 rounded-full bg-white" /> BAE Engineering · Enugu
        </motion.p>
        <motion.h1 variants={staggerVariants} className="text-[clamp(3rem,10vw,7.2rem)] font-bold leading-[0.86] tracking-[-0.075em]">
          <motion.span variants={heroLineVariants} className="block">Automotive</motion.span>
          <motion.span variants={heroLineVariants} className="block">electrical.</motion.span>
          <motion.span variants={heroLineVariants} className="block">
            <em className="font-display font-normal tracking-[-0.055em] text-white/70">In focus.</em>
          </motion.span>
        </motion.h1>
        <motion.p variants={revealVariants} className="mt-8 max-w-md text-[15px] leading-relaxed text-white/75 sm:text-lg">
          Scanning, programming and electrical services for your vehicle in Coal Camp, Enugu.
        </motion.p>
        <motion.div variants={staggerVariants} className="mt-7 flex flex-wrap gap-3">
          <motion.a variants={revealVariants} whileHover={hoverLift} whileTap={tapPress}
            className={button + ' bg-white text-ink hover:bg-fog'} href={'tel:' + business.phones[0]}>
            <Icon name="phone" /> Call Bukado
          </motion.a>
          <motion.a variants={revealVariants} whileHover={hoverLift} whileTap={tapPress}
            className={button + ' border border-white/40 text-white hover:border-white'} href="#services">
            Explore services <Icon name="arrow" />
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
    <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 text-white/600 font-bold sm:bottom-6 sm:right-5 sm:gap-3 md:right-8 lg:right-14" aria-live="polite ">
      <span className={eyebrow + ' hidden sm:inline'}>{photos[active].label}</span>
      <span className="font-mono text-[10px]">{String(active + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
      {[-1, 1].map(direction => <motion.button key={direction} type="button" onClick={() => step(direction)}
        whileHover={{ scale: 1.08 }} whileTap={tapPress}
        aria-label={direction === -1 ? 'Previous photograph' : 'Next photograph'}
        className="grid h-9 w-9 place-items-center text-white rounded-full border  text-sm transition hover:bg-white hover:text-ink">
        {direction === -1 ? '←' : '→'}
      </motion.button>)}
    </div>
  </section>;
}

