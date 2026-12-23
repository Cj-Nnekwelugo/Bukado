const paths = {
scan: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 12h2l2-4 2 8 2-4h1"/></>,
key: <><circle cx="8" cy="8" r="4"/><path d="m11 11 9 9m-4-4 3-3m-6 0 3-3"/></>,
dash: <><path d="M3 18a9 9 0 1 1 18 0H3Zm9-4 4-5M7 15l-1-1m6-7v2"/></>,
remote: <><rect x="7" y="3" width="10" height="18" rx="4"/><path d="M10 8h4m-4 4h4"/></>,
starter: <><path d="M4 9h12v9H4zM16 11h4v5h-4M7 6v3m6-3v3M2 12h2m5 2h3"/></>,
alternator: <><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 5V2m-6 6L3 6m3 10-3 2m9 1v3m6-6 3 2m-3-10 3-2"/></>,
window: <><path d="m4 18 2-12h12l2 12H4Zm2-4h12M12 7v7"/></>,
light: <><path d="M13 5c5 0 7 3 7 7s-2 7-7 7H9V5h4ZM2 7h4m-4 5h4m-4 5h4"/></>,
phone: <><path d="M7 3 4 5c-1 7 8 16 15 15l2-3-5-4-2 2c-3-1-5-3-6-6l2-2-3-4Z"/></>,
pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
car: <><path d="m4 13 2-6h12l2 6v5H4v-5Zm0 0h16M7 18v3m10-3v3"/></>
};
export function Icon({ name, className = 'h-5 w-5 shrink-0' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export function BrandMark() { return <svg className="h-11 w-11 shrink-0" viewBox="0 0 52 52" aria-hidden="true"><g fill="currentColor"><path d="M4 33l5-2 4 3 4-3 4 2 5-3 4 3 5-2 4 3 5-1 4 5-4 4-5-1-3 5-6-2-4 3-5-3-5 1-3-5-5-1Z"/><path d="M12 6a7 7 0 0 0 2 12l5 16 5-2-5-17a7 7 0 0 0 0-9l-4 6-5-2Z"/><path d="M25 5h4v8h2v5h-2v7h2v4h-2v5h-4v-5h-2v-4h2v-7h-2v-5h2Z"/><path d="m36 8 12 3-2 8-4-1-4 15-4-1 4-15-4-1Z"/></g></svg>; }
