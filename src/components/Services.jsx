import { useState } from 'react';
import { services } from '../data';
import { Icon } from './Icons';
import { container, eyebrow, heading } from '../ui';
import vehicle from '../assets/vehicle-image.svg';

export default function Services({ onEnquire }) {
  const [selected, setSelected] = useState(0);
  return <section id="services" className="relative overflow-hidden bg-[#111111] py-20 text-white md:py-28">
    <div className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:72px_72px]" />
    <div className={container + ' relative'}>
      <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p data-reveal className={eyebrow + ' mb-5 text-white/55'}>02 / Services</p>
          <h2 data-reveal className={heading}>Explore the <em className="font-display font-normal text-white/75">services.</em></h2>
        </div>
        <p data-reveal className="max-w-xs text-sm leading-relaxed text-white/55">Select a service to view it and enquire with Bukado.</p>
      </div>
      <div className="grid gap-2 md:grid-cols-[.88fr_1.12fr]">
        <div className="grid gap-1.5">
        {services.map((service, index) => <button key={service.name} type="button"
          data-reveal
          style={{ transitionDelay: `${index * 45}ms` }}
          aria-pressed={selected === index} onClick={() => setSelected(index)}
          className={'group grid min-h-14 grid-cols-[28px_minmax(0,1fr)_20px] items-center gap-2 border px-3 text-left transition duration-200 sm:grid-cols-[34px_minmax(0,1fr)_20px] sm:gap-3 sm:px-4 ' +
            (selected === index ? 'border-white/20 bg-[#dfe4e8] text-ink' : 'border-white/10 bg-white/[.03] text-white hover:border-white/25 hover:bg-white/[.07]')}>
          <span className="font-mono text-[10px] text-current/50">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-[13px] font-bold leading-snug tracking-tight sm:text-base">{service.name}</span>
          <span aria-hidden="true" className="text-sm text-current/50 transition group-hover:translate-x-0.5">↗</span>
        </button>)}
        </div>
        <div data-reveal className="relative mt-5 min-h-[320px] overflow-hidden border border-white/10 bg-[#151515] sm:min-h-[360px] md:mt-0 md:min-h-[520px]">
          <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:48px_48px]" />
          <span className={eyebrow + ' absolute left-5 top-5 text-white/45'}>{String(selected + 1).padStart(2, '0')} / 08</span>
          <img src={vehicle} alt="" className="absolute inset-x-5 bottom-20 w-[calc(100%-2.5rem)] object-contain sm:bottom-24" />
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[#111111]/90 p-4 backdrop-blur-sm sm:p-5">
            <p className={eyebrow + ' mb-2 text-white/45'}>Selected service</p>
            <h3 aria-live="polite" className="text-xl font-bold tracking-tight sm:text-2xl">{services[selected].name}</h3>
            <a href="#contact" onClick={() => onEnquire(services[selected].name)}
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
              Enquire about this service <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

