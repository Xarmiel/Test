import React from 'react';
const paths = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.3" /><rect x="14" y="3" width="7" height="7" rx="1.3" /><rect x="3" y="14" width="7" height="7" rx="1.3" /><rect x="14" y="14" width="7" height="7" rx="1.3" /></>,
  inbox: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 13h5l2 3h4l2-3h5" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="10.7" cy="10.7" r="6.7" /><path d="m16 16 4.7 4.7" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  refresh: <><path d="M20 10a8 8 0 0 0-14.7-3.9L3 9" /><path d="M3 3v6h6" /><path d="M4 14a8 8 0 0 0 14.7 3.9L21 15" /><path d="M21 21v-6h-6" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.5 1.5 0 0 0 .3 1.6l.1.1-2.1 2.1-.1-.1a1.5 1.5 0 0 0-1.6-.3l-.4.2V21h-3v-2.4l-.7-.2a1.5 1.5 0 0 0-1.5.3l-.2.1-2.1-2.1.2-.2a1.5 1.5 0 0 0 .3-1.5l-.3-.6H5v-3h2.4l.2-.6a1.5 1.5 0 0 0-.3-1.6L7.2 9l2.1-2.1.2.2a1.5 1.5 0 0 0 1.5.3l.6-.3V5h3v2.4l.6.2a1.5 1.5 0 0 0 1.6-.3l.1-.1L19 9l-.1.2a1.5 1.5 0 0 0-.3 1.6l.2.6H21v3h-2.3z" transform="translate(-1.5 -1.5) scale(1.1)" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18" /></>,
  list: <><path d="M9 6h12M9 12h12M9 18h12" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>,
  check: <path d="m5 12 4.5 4.5L19 7" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  alert: <><path d="M12 3 2.6 20h18.8z" /><path d="M12 9v5M12 17.5h.01" /></>,
  focus: <><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3M21 16v3a2 2 0 0 1-2 2h-3" /></>,
  zap: <path d="m13 2-9 12h7l-1 8 10-12h-7z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />
};
export default function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.grid}</svg>;
}
