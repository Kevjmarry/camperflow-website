// Small line icons for capability cards. Keyed by name so copy in messages/*.json can pick one.
const S = {stroke: '#2563eb', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};

const ICONS: Record<string, React.ReactNode> = {
  board: (<><rect x="2" y="3" width="14" height="12" rx="2" {...S} /><path d="M2 7h14M7 7v8" {...S} /></>),
  calendar: (<><rect x="2" y="3.5" width="14" height="12" rx="2" {...S} /><path d="M2 7.5h14M6 2v3M12 2v3" {...S} /><path d="M5.5 10.5h2M10 10.5h2.5M5.5 13h2" {...S} opacity=".55" /></>),
  timeline: (<><path d="M2 4h14M2 9h14M2 14h14" {...S} opacity=".35" /><rect x="3" y="2.5" width="6" height="3" rx="1" {...S} /><rect x="7" y="7.5" width="7" height="3" rx="1" {...S} /><rect x="4" y="12.5" width="5" height="3" rx="1" {...S} /></>),
  import: (<><path d="M9 2v9M5.5 7.5L9 11l3.5-3.5" {...S} /><path d="M3 12v2.5A1.5 1.5 0 0 0 4.5 16h9a1.5 1.5 0 0 0 1.5-1.5V12" {...S} /></>),
  euro: (<><circle cx="9" cy="9" r="6.5" {...S} /><path d="M11.5 6.3A3 3 0 0 0 7 9a3 3 0 0 0 4.5 2.7M5.5 8h4M5.5 10h4" {...S} /></>),
  van: (<><path d="M2 12V6.5A1.5 1.5 0 0 1 3.5 5H12l3 3.5V12" {...S} /><path d="M2 12h14" {...S} /><circle cx="5.5" cy="13" r="1.5" {...S} /><circle cx="12.5" cy="13" r="1.5" {...S} /><path d="M9 5v3.5h6" {...S} opacity=".5" /></>),
  checklist: (<><rect x="3" y="2" width="12" height="14" rx="2" {...S} /><path d="M6 7l1.5 1.5L10.5 6M6 11.5l1.5 1.5 3-2.5" {...S} /></>),
  bolt: (<path d="M10 1.5L4 10h4.5L8 16.5 14 8H9.5L10 1.5z" {...S} />),
  rewind: (<><path d="M3 9a6 6 0 1 0 1.8-4.3" {...S} /><path d="M3 2.5v3h3" {...S} /><path d="M9 6v3l2 1.5" {...S} /></>),
  camera: (<><rect x="2" y="5" width="14" height="10" rx="2" {...S} /><path d="M6 5l1-2h4l1 2" {...S} /><circle cx="9" cy="10" r="2.5" {...S} /></>),
  lock: (<><rect x="3.5" y="8" width="11" height="8" rx="1.5" {...S} /><path d="M6 8V5.5a3 3 0 0 1 6 0V8" {...S} /><path d="M9 11v2" {...S} /></>),
  phone: (<><rect x="5" y="1.5" width="8" height="15" rx="1.8" {...S} /><path d="M8 14h2" {...S} /></>),
  portal: (<><rect x="2" y="3" width="14" height="12" rx="2" {...S} /><path d="M2 6.5h14" {...S} /><path d="M5 9.5h5M5 12h3" {...S} opacity=".6" /></>),
  user: (<><circle cx="9" cy="5.5" r="2.5" {...S} /><path d="M4.5 15v-.5a4.5 4.5 0 0 1 9 0v.5" {...S} /></>),
  team: (<><circle cx="6.5" cy="6" r="2.2" {...S} /><circle cx="12.5" cy="6.5" r="1.8" {...S} opacity=".6" /><path d="M2.5 15v-.5a4 4 0 0 1 8 0v.5M11 11.2a3.3 3.3 0 0 1 4.5 3.1v.7" {...S} /></>),
  bell: (<><path d="M5 12.5V8a4 4 0 0 1 8 0v4.5l1.5 1.5h-11L5 12.5z" {...S} /><path d="M7.5 16h3" {...S} /></>),
  chart: (<><path d="M2.5 15.5h13" {...S} /><rect x="4" y="9" width="2.5" height="6" rx=".6" {...S} /><rect x="8" y="5.5" width="2.5" height="9.5" rx=".6" {...S} /><rect x="12" y="3" width="2.5" height="12" rx=".6" {...S} /></>),
  widget: (<><rect x="2" y="2.5" width="14" height="13" rx="2" {...S} /><rect x="9" y="8" width="5" height="5.5" rx="1" {...S} /><path d="M4.5 6h9M4.5 9h2.5" {...S} opacity=".5" /></>),
  star: (<path d="M9 2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L9 12.8 4.8 15l.8-4.7L2.2 7l4.7-.7L9 2z" {...S} />),
  message: (<><path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5v6a1.5 1.5 0 0 1-1.5 1.5H8l-3.5 3v-3h0A1.5 1.5 0 0 1 3 10.5v-6z" {...S} /><path d="M6 6.5h6M6 9h4" {...S} opacity=".55" /></>),
  globe: (<><circle cx="9" cy="9" r="6.5" {...S} /><path d="M9 2.5c-2 1.5-2 11 0 13M9 2.5c2 1.5 2 11 0 13M2.5 9h13" {...S} opacity=".6" /></>),
  compass: (<><circle cx="9" cy="9" r="6.5" {...S} /><path d="M11.5 6.5l-1.5 3.5-3.5 1.5 1.5-3.5 3.5-1.5z" {...S} /></>),
  shield: (<><path d="M9 2L3.5 4.5v5.5c0 3.5 2.5 5.5 5.5 6 3-.5 5.5-2.5 5.5-6V4.5L9 2z" {...S} /><path d="M6.5 9l2 2 4-4" {...S} /></>),
  tag: (<><path d="M2.5 9.5V3.5a1 1 0 0 1 1-1h6l6 6-7 7-6-6z" {...S} /><circle cx="6" cy="6" r="1.2" {...S} /></>),
  layers: (<><path d="M9 2.5l6.5 3.5L9 9.5 2.5 6 9 2.5z" {...S} /><path d="M2.5 9L9 12.5 15.5 9M2.5 12L9 15.5 15.5 12" {...S} opacity=".55" /></>),
  repeat: (<><path d="M3 7a5 5 0 0 1 9-2.5L14 6.5M15 11a5 5 0 0 1-9 2.5L4 11.5" {...S} /><path d="M14 3v3.5h-3.5M4 15v-3.5h3.5" {...S} /></>),
  doc: (<><path d="M4 2h6.5L14 5.5V16H4z" {...S} /><path d="M10 2v4h4" {...S} /><path d="M6.5 9h5M6.5 11.5h5M6.5 14h3" {...S} opacity=".55" /></>),
  mail: (<><rect x="2" y="4" width="14" height="10" rx="1.5" {...S} /><path d="M2.5 5l6.5 5 6.5-5" {...S} /></>),
  code: (<><path d="M6 5L2.5 9 6 13M12 5l3.5 4-3.5 4M10.2 3.5l-2.4 11" {...S} /></>),
  target: (<><circle cx="9" cy="9" r="6.5" {...S} /><circle cx="9" cy="9" r="3.5" {...S} opacity=".6" /><circle cx="9" cy="9" r=".8" {...S} /></>),
  link: (<><path d="M7.5 10.5a3 3 0 0 0 4.2 0l2.6-2.6a3 3 0 0 0-4.2-4.2L9 4.8" {...S} /><path d="M10.5 7.5a3 3 0 0 0-4.2 0L3.7 10.1a3 3 0 0 0 4.2 4.2L9 13.2" {...S} /></>),
  pen: (<><path d="M3 15l1-3.5L12 3.5l2.5 2.5-8 8L3 15z" {...S} /><path d="M10.5 5l2.5 2.5" {...S} /></>),
  archive: (<><rect x="2" y="3" width="14" height="3.5" rx="1" {...S} /><path d="M3.5 6.5V15h11V6.5M7 9.5h4" {...S} /></>),
  scale: (<><path d="M9 2.5v13M5 15.5h8M3 6h12" {...S} /><path d="M3 6l-1.5 4a2 2 0 0 0 3 0L3 6zM15 6l-1.5 4a2 2 0 0 0 3 0L15 6z" {...S} /></>),
  id: (<><rect x="2" y="4" width="14" height="10" rx="1.5" {...S} /><circle cx="6.5" cy="8.5" r="1.6" {...S} /><path d="M4.5 12a2.2 2.2 0 0 1 4 0M10.5 7.5h3.5M10.5 10h2.5" {...S} /></>),
  sparkle: (<path d="M9 2l1.4 4.6L15 8l-4.6 1.4L9 14l-1.4-4.6L3 8l4.6-1.4L9 2z" {...S} />),
  wrench: (<path d="M11.5 2.5a3.5 3.5 0 0 0-3.3 4.6L2.8 12.5a1.4 1.4 0 0 0 2 2l5.4-5.4a3.5 3.5 0 0 0 4.6-3.3l-2 2-2-.5-.5-2 2-2a3.5 3.5 0 0 0-.8-.8z" {...S} />),
};

export default function CapIcon({name}: {name: string}) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {ICONS[name] ?? ICONS.checklist}
    </svg>
  );
}
