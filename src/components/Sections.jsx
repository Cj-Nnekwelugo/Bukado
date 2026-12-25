import { motion } from 'motion/react';
import { business, makes } from '../data';
import { Icon } from './Icons';
import { Brand } from './NavigationHero';
import { container, eyebrow, heading, button } from '../ui';
import { hoverLift, revealVariants, staggerVariants, tapPress, viewportOnce } from '../motion';
import workshop from '../assets/workshop-image.jpg';
import directorProfile from '../assets/bukado-profile-Image.jpeg';

export function Makes() {
  return <div className="border-y border-white/10 bg-[#171717] text-white">
    <motion.div variants={staggerVariants} initial="hidden" whileInView="visible" viewport={viewportOnce}
      className={container + ' flex min-h-[76px] flex-col justify-center gap-3 py-4 md:flex-row md:items-center md:gap-8'}>
      <motion.span variants={revealVariants} className={eyebrow + ' shrink-0 text-white/55'}>Vehicle makes</motion.span>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-white/80">
        {makes.map(make => <motion.span key={make} variants={revealVariants}
          className="text-sm font-bold tracking-tight">{make}</motion.span>)}
      </div>
    </motion.div>
  </div>;
}

export function About() {
  return <section id="about" className="bg-paper py-20 md:py-28">
    <motion.div variants={staggerVariants} initial="hidden" whileInView="visible" viewport={viewportOnce}
      className={container + ' grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16'}>
      <motion.div variants={revealVariants} className="relative overflow-hidden bg-fog">
        <motion.img whileHover={{ scale: 1.025 }} transition={{ duration: 0.45 }}
          src={workshop} alt="Illustrative photograph of a technician inspecting an engine"
          className="aspect-[1.55] w-full object-cover contrast-125 grayscale" />
        <span className={eyebrow + ' absolute bottom-4 left-4 bg-ink px-3 py-2 text-white'}>Workshop imagery</span>
      </motion.div>
      <motion.div variants={revealVariants}>
        <p className={eyebrow + ' mb-4 text-slate-ink'}>01 / About Bukado</p>
        <h2 className={heading}>Electrical work,<br /><em className="font-display font-normal">with focus.</em></h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-ink">
          {business.name}, also known as {business.alternateName}, serves vehicle owners in Coal Camp, Enugu.
          The business is directed by {business.director}
        </p>
        <motion.a href="#contact" whileHover={hoverLift} whileTap={tapPress}
          className={button + ' mt-6 border border-ink hover:bg-ink hover:text-white'}>
          Visit or contact Bukado <Icon name="arrow" />
        </motion.a>
      </motion.div>
    </motion.div>
  </section>;
}

const reasons = [
  ['scan', 'Electrical focus', 'Services span scanning, programming and vehicle electrical components.'],
  ['car', 'Multiple vehicle makes', 'The workshop works with Toyota, Honda, Lexus and other listed makes.'],
  ['pin', 'Local workshop', 'Find Bukado on Ejindu Street in Coal Camp, Enugu.']
];
export function Why() {
  return <section id="why" className="bg-paper py-20 md:py-28">
    <div className={container}>
      <motion.div variants={staggerVariants} initial="hidden" whileInView="visible" viewport={viewportOnce}>
        <motion.p variants={revealVariants} className={eyebrow + ' mb-5 text-slate-ink'}>03 / Why Bukado</motion.p>
        <motion.h2 variants={revealVariants} className={heading}>Why choose <em className="font-display font-normal">us.</em></motion.h2>
      </motion.div>
      <motion.div variants={staggerVariants} initial="hidden" whileInView="visible" viewport={viewportOnce}
        className="mt-10 grid gap-3 md:grid-cols-3">
        {reasons.map(([icon, title, description], index) => <motion.article key={title}
          variants={revealVariants} whileHover={hoverLift} whileTap={tapPress}
          className="group relative min-h-[185px] overflow-hidden rounded-2xl border border-black/10 bg-white/70 p-5 shadow-[0_10px_28px_rgba(16,16,16,0.05)] transition duration-200 before:absolute before:-right-8 before:-top-8 before:z-0 before:h-24 before:w-24 before:rounded-full before:bg-[#dfe4e8]/70 before:transition-transform hover:border-black/20 hover:bg-white hover:shadow-[0_16px_34px_rgba(16,16,16,0.1)] group-hover:before:scale-125 sm:p-7">
          <div className="relative z-10 mb-7 flex items-center justify-between text-ink">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-black/5 bg-white shadow-sm">
              <Icon name={icon} className="h-5 w-5 shrink-0" />
            </span>
            <span className={eyebrow + ' rounded-full border border-black/10 bg-white/70 px-3 py-1 text-slate-ink'}>0{index + 1}</span>
          </div>
          <h3 className="relative z-10 text-[19px] font-bold leading-tight tracking-tight">{title}</h3>
          <p className="relative z-10 mt-3 text-sm leading-[1.65] text-slate-ink">{description}</p>
        </motion.article>)}
      </motion.div>
      <motion.article variants={revealVariants} initial="hidden" whileInView="visible" viewport={viewportOnce}
        whileHover={hoverLift} whileTap={tapPress}
        className="relative mt-8 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-3xl border border-black/10 bg-white/75 px-4 py-5 shadow-[0_12px_32px_rgba(16,16,16,0.07)] before:absolute before:-right-10 before:-top-12 before:h-40 before:w-40 before:rounded-full before:border-[18px] before:border-[#dfe4e8]/60 sm:mt-10 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-5 sm:px-7 sm:py-6 md:min-h-[150px]">
        <span aria-hidden="true" className="pointer-events-none absolute right-8 top-8 h-3 w-3 rounded-full bg-ink/15" />
        <img
          src={directorProfile}
          alt={`Portrait of ${business.director}`}
          className="relative z-10 h-16 w-16 rounded-full border-4 border-white object-cover object-top shadow-md sm:h-24 sm:w-24"
        />
        <div className="relative z-10 min-w-0">
          <p className={eyebrow + ' mb-2 text-slate-ink'}>Electrical Technician profile</p>
          <h3 className="break-words text-lg font-bold tracking-tight sm:text-2xl">{business.technician}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-ink sm:text-base">
              {business.name}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-ink">
            No 18 Ejindu Street, Coal Camp, Enugu 
          </p>
        </div>
      </motion.article>
    </div>
  </section>;
}

export function Contact({ enquiry }) {
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(business.mapQuery);
  return <section id="contact" className="bg-[#111111] py-20 text-white md:py-24">
    <div className={container + ' grid items-end gap-8 sm:gap-12 lg:grid-cols-[1fr_.72fr]'}>
      <motion.div variants={staggerVariants} initial="hidden" whileInView="visible" viewport={viewportOnce}>
        <motion.p variants={revealVariants} className={eyebrow + ' mb-5 text-white/55'}>Get in touch</motion.p>
        <motion.h2 variants={revealVariants} className={heading}>Contact Bukado.</motion.h2>
        <motion.p variants={revealVariants} className="mt-5 text-base text-white/65">{enquiry ? 'Call to ask about ' + enquiry.toLowerCase() + '.' : 'Call to discuss your vehicle’s electrical needs.'}</motion.p>
      </motion.div>
      <motion.div variants={staggerVariants} initial="hidden" whileInView="visible" viewport={viewportOnce}
        className="grid gap-x-8 gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-2">
        <motion.div variants={revealVariants}>
          <div className="mb-3 flex items-center gap-3"><Icon name="phone" /><p className={eyebrow + ' text-white/55'}>Phone or WhatsApp</p></div>
          {business.phones.map(phone => <motion.a key={phone} href={'tel:' + phone}
            whileHover={hoverLift} whileTap={tapPress}
            className="block text-sm font-bold hover:underline">{phone}</motion.a>)}
        </motion.div>
        <motion.div variants={revealVariants}>
          <div className="mb-3 flex items-center gap-3"><Icon name="pin" /><p className={eyebrow + ' text-white/55'}>Visit</p></div>
          <p className="text-sm leading-relaxed text-white/75">{business.address}</p>
          <motion.a href={map} target="_blank" rel="noopener noreferrer" whileHover={hoverLift} whileTap={tapPress}
            className="mt-3 inline-block text-sm font-bold underline underline-offset-4">Find on map ↗</motion.a>
        </motion.div>
      </motion.div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="border-t border-white/10 bg-[#111111] text-white">
    <div className={container + ' flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between'}>
      <Brand /><p className="text-sm text-white/65">© {new Date().getFullYear()} Bukado  Automobile Electrical. All rights reserved. Designed by <motion.a whileHover={hoverLift} whileTap={tapPress} href="https://portfolio-sigma-bay-48.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline text-white hover:text-red-100 ">CJ</motion.a>.</p>
      <motion.a whileHover={hoverLift} whileTap={tapPress} href="#top" className="text-sm font-semibold hover:underline">Back to top ↑</motion.a>
    </div>
  </footer>;
}

