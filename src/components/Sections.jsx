import { business, makes } from '../data';
import { Icon } from './Icons';
import { Brand } from './NavigationHero';
import { container, eyebrow, heading, button } from '../ui';
import workshop from '../assets/workshop-image.jpg';
import directorProfile from '../assets/bukado-profile-Image.jpeg';

export function Makes() {
  return <div className="border-y border-white/10 bg-[#171717] text-white">
    <div className={container + ' flex min-h-[76px] flex-col justify-center gap-3 py-4 md:flex-row md:items-center md:gap-8'}>
      <span className={eyebrow + ' shrink-0 text-white/55'}>Vehicle makes</span>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-white/80">
        {makes.map(make => <span key={make} className="text-sm font-bold tracking-tight">{make}</span>)}
      </div>
    </div>
  </div>;
}

export function About() {
  return <section id="about" className="bg-paper py-20 md:py-28">
    <div className={container + ' grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16'}>
      <div data-reveal className="relative overflow-hidden bg-fog">
        <img src={workshop} alt="Illustrative photograph of a technician inspecting an engine"
          className="aspect-[1.55] w-full object-cover contrast-125 grayscale" />
        <span className={eyebrow + ' absolute bottom-4 left-4 bg-ink px-3 py-2 text-white'}>Workshop imagery</span>
      </div>
      <div data-reveal>
        <p className={eyebrow + ' mb-4 text-slate-ink'}>01 / About Bukado</p>
        <h2 className={heading}>Electrical work,<br /><em className="font-display font-normal">with focus.</em></h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-ink">
          {business.name}, also known as {business.alternateName}, serves vehicle owners in Coal Camp, Enugu.
          The business is directed by {business.director}
        </p>
        <a href="#contact" className={button + ' mt-6 border border-ink hover:bg-ink hover:text-white'}>
          Visit or contact Bukado <Icon name="arrow" />
        </a>
      </div>
    </div>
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
      <p data-reveal className={eyebrow + ' mb-5 text-slate-ink'}>03 / Why Bukado</p>
      <h2 data-reveal className={heading}>Why choose <em className="font-display font-normal">us.</em></h2>
      <div className="mt-10 grid gap-3 md:grid-cols-3">
        {reasons.map(([icon, title, description], index) => <article key={title}
          data-reveal
          style={{ transitionDelay: `${index * 100}ms` }}
          className="min-h-[185px] border border-black/15 bg-paper p-5 transition duration-200 hover:-translate-y-1 hover:bg-white sm:p-7">
          <div className="mb-7 flex items-center justify-between text-ink">
            <Icon name={icon} className="h-6 w-6 shrink-0" />
            <span className={eyebrow + ' text-slate-ink'}>0{index + 1}</span>
          </div>
          <h3 className="text-[19px] font-bold leading-tight tracking-tight">{title}</h3>
          <p className="mt-3 text-sm leading-[1.65] text-slate-ink">{description}</p>
        </article>)}
      </div>
      <article data-reveal className="mt-8 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 border border-black/15 bg-paper px-4 py-5 sm:mt-10 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-5 sm:px-7 sm:py-6 md:min-h-[150px]">
        <img
          src={directorProfile}
          alt={`Portrait of ${business.director}`}
          className="h-16 w-16 rounded-full object-cover object-top sm:h-24 sm:w-24"
        />
        <div className="min-w-0">
          <p className={eyebrow + ' mb-2 text-slate-ink'}>Electrical Technician profile</p>
          <h3 className="break-words text-lg font-bold tracking-tight sm:text-2xl">{business.technician}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-ink sm:text-base">
              {business.name}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-ink">
            No 18 Ejindu Street, Coal Camp, Enugu 
          </p>
        </div>
      </article>
    </div>
  </section>;
}

export function Contact({ enquiry }) {
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(business.mapQuery);
  return <section id="contact" className="bg-[#111111] py-20 text-white md:py-24">
    <div className={container + ' grid items-end gap-8 sm:gap-12 lg:grid-cols-[1fr_.72fr]'}>
      <div>
        <p data-reveal className={eyebrow + ' mb-5 text-white/55'}>Get in touch</p>
        <h2 data-reveal className={heading}>Contact Bukado.</h2>
        <p className="mt-5 text-base text-white/65">{enquiry ? 'Call to ask about ' + enquiry.toLowerCase() + '.' : 'Call to discuss your vehicle’s electrical needs.'}</p>
      </div>
      <div className="grid gap-x-8 gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center gap-3"><Icon name="phone" /><p className={eyebrow + ' text-white/55'}>Phone or WhatsApp</p></div>
          {business.phones.map(phone => <a key={phone} href={'tel:' + phone} className="block text-sm font-bold hover:underline">{phone}</a>)}
        </div>
        <div>
          <div className="mb-3 flex items-center gap-3"><Icon name="pin" /><p className={eyebrow + ' text-white/55'}>Visit</p></div>
          <p className="text-sm leading-relaxed text-white/75">{business.address}</p>
          <a href={map} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold underline underline-offset-4">Find on map ↗</a>
        </div>
      </div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="border-t border-white/10 bg-[#111111] text-white">
    <div className={container + ' flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between'}>
      <Brand /><p className="text-sm text-white/65">© {new Date().getFullYear()} Bukado  Automobile Electrical. All rights reserved. Designed by <a href="https://portfolio-sigma-bay-48.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline text-white hover:text-red-100 ">CJ</a>.</p>
      <a href="#top" className="text-sm font-semibold hover:underline">Back to top ↑</a>
    </div>
    
  </footer>;
}

