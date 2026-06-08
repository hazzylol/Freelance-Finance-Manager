// icons.jsx — minimal line icons for the Freelancer Finance Manager
// Stroke-based, inherit currentColor. Exported to window.

function Icon({ name, size = 22, stroke = 2, style }) {
  const p = {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: stroke,
    strokeLinecap: 'round', strokeLinejoin: 'round', style,
  };
  switch (name) {
    case 'home': return (<svg {...p}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>);
    case 'invoice': return (<svg {...p}><path d="M6 2.5h9l4 4V21.5H6z"/><path d="M14.5 2.5V7h4.5"/><path d="M9 12h7M9 15.5h7M9 8.5h2.5"/></svg>);
    case 'clients': return (<svg {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.2 2.5-5.2 5.5-5.2s5.5 2 5.5 5.2"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6.1"/><path d="M17.5 14.9c2 .6 3.5 2.4 3.5 5.1"/></svg>);
    case 'chart': return (<svg {...p}><path d="M4 4v16h16"/><rect x="7" y="11" width="3" height="6" rx="0.6"/><rect x="12.5" y="7" width="3" height="10" rx="0.6"/><rect x="18" y="13" width="2.5" height="4" rx="0.6" style={{display:'none'}}/></svg>);
    case 'tax': return (<svg {...p}><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5h.01M15.5 15.5h.01"/><path d="M15.5 8.5 8.5 15.5"/></svg>);
    case 'plus': return (<svg {...p}><path d="M12 5v14M5 12h14"/></svg>);
    case 'arrowUp': return (<svg {...p}><path d="M12 19V5M6 11l6-6 6 6"/></svg>);
    case 'arrowDown': return (<svg {...p}><path d="M12 5v14M6 13l6 6 6-6"/></svg>);
    case 'arrowUpRight': return (<svg {...p}><path d="M7 17 17 7M9 7h8v8"/></svg>);
    case 'chevronRight': return (<svg {...p}><path d="m9 5 7 7-7 7"/></svg>);
    case 'chevronDown': return (<svg {...p}><path d="m5 9 7 7 7-7"/></svg>);
    case 'chevronLeft': return (<svg {...p}><path d="m15 5-7 7 7 7"/></svg>);
    case 'search': return (<svg {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>);
    case 'bell': return (<svg {...p}><path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9Z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>);
    case 'calendar': return (<svg {...p}><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>);
    case 'check': return (<svg {...p}><path d="m5 12.5 4.5 4.5L19 7"/></svg>);
    case 'clock': return (<svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>);
    case 'alert': return (<svg {...p}><path d="M12 8v5M12 16.5h.01"/><circle cx="12" cy="12" r="9"/></svg>);
    case 'x': return (<svg {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>);
    case 'wallet': return (<svg {...p}><path d="M3.5 8a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 19.5 8"/><rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M16 13h.01"/><path d="M20.5 11h-4a2 2 0 0 0 0 4h4"/></svg>);
    case 'receipt': return (<svg {...p}><path d="M5 3.5h14v17l-2.5-1.5L14 20.5 12 19l-2 1.5-2.5-1.5L5 20.5z"/><path d="M9 8h6M9 12h6"/></svg>);
    case 'trending': return (<svg {...p}><path d="M3 16.5 9 10l4 4 8-8.5"/><path d="M16 5.5h5v5"/></svg>);
    case 'dollar': return (<svg {...p}><path d="M12 2.5v19"/><path d="M16.5 6.5c-1-1.2-2.6-1.8-4.5-1.8-2.5 0-4.5 1.2-4.5 3.3 0 2 1.8 2.9 4.5 3.4s4.5 1.4 4.5 3.4-2 3.3-4.5 3.3c-1.9 0-3.5-.6-4.5-1.8"/></svg>);
    case 'filter': return (<svg {...p}><path d="M4 6h16M7 12h10M10 18h4"/></svg>);
    case 'more': return (<svg {...p}><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>);
    case 'briefcase': return (<svg {...p}><rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5h18"/></svg>);
    case 'phone': return (<svg {...p}><path d="M4 5.5C4 4.7 4.7 4 5.5 4h2.2c.6 0 1.1.4 1.3 1l.9 3c.1.5 0 1-.4 1.3l-1.4 1.1a12 12 0 0 0 4.8 4.8l1.1-1.4c.3-.4.8-.5 1.3-.4l3 .9c.6.2 1 .7 1 1.3v2.2c0 .8-.7 1.5-1.5 1.5A15.5 15.5 0 0 1 4 5.5Z"/></svg>);
    case 'mail': return (<svg {...p}><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 5.5L20 7"/></svg>);
    case 'send': return (<svg {...p}><path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8-8-4z"/></svg>);
    case 'edit': return (<svg {...p}><path d="M4 20h4L18.5 9.5a2 2 0 0 0-3-3L5 17z"/><path d="M14 8l2.5 2.5"/></svg>);
    case 'download': return (<svg {...p}><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5"/><path d="M4 19h16"/></svg>);
    case 'percent': return (<svg {...p}><path d="M6 18 18 6"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/></svg>);
    case 'sliders': return (<svg {...p}><path d="M4 8h10M18 8h2M4 16h2M10 16h10"/><circle cx="16" cy="8" r="2"/><circle cx="8" cy="16" r="2"/></svg>);
    default: return (<svg {...p}><circle cx="12" cy="12" r="9"/></svg>);
  }
}

window.Icon = Icon;
