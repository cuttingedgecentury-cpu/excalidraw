const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.1,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  "aria-hidden": "true",
};

export const ArrowUpRight = (props) => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
    <path d="M3.5 10.5 10.5 3.5M4.6 3.5h5.9v5.9" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const ArrowRight = (props) => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
    <path d="M2 7h9.5M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const ArrowLeft = (props) => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
    <path d="M12 7H2.5M6 3.5 2.5 7 6 10.5" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const ArrowUp = (props) => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
    <path d="M7 12V2.5M3.5 6 7 2.5 10.5 6" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const CloseIcon = (props) => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
    <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const InstagramIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" strokeWidth="1" />
    <circle cx="12" cy="12" r="4" strokeWidth="1" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const icons = {
  plan: (
    <svg {...base}>
      <rect x="2.5" y="2.5" width="19" height="19" />
      <path d="M2.5 9.5h7v-7M9.5 21.5v-7h12M16.5 9.5h5" />
    </svg>
  ),
  interior: (
    <svg {...base}>
      <path d="M5 13V8.5A3.5 3.5 0 0 1 8.5 5h7A3.5 3.5 0 0 1 19 8.5V13" />
      <path d="M3 13h18v4.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M6.5 19.5v2M17.5 19.5v2" />
    </svg>
  ),
  build: (
    <svg {...base}>
      <path d="M3 21V9l9-5 9 5v12" />
      <path d="M9 21v-7h6v7" />
      <path d="M3 12.5h18" />
    </svg>
  ),
  manage: (
    <svg {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="m7.8 12.4 2.8 2.8 5.6-6" />
    </svg>
  ),
  discover: (
    <svg {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.2 4.9-5 2.3 2.2-4.9z" />
    </svg>
  ),
  design: (
    <svg {...base}>
      <path d="M4 20l3.6-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z" />
      <path d="m14.2 6.4 3.4 3.4" />
    </svg>
  ),
  planstep: (
    <svg {...base}>
      <rect x="4" y="3" width="16" height="18" />
      <path d="M4 9.5h16M9.5 9.5v11.5" />
    </svg>
  ),
  complete: (
    <svg {...base}>
      <path d="M4 21V10.5a8 8 0 0 1 16 0V21" />
      <path d="M9 21v-8h6v8" />
    </svg>
  ),
  exhibition: (
    <svg {...base}>
      <path d="M3 20h18M5 20V8h14v12" />
      <path d="M9.5 20v-6h5v6M5 8l7-4 7 4" />
    </svg>
  ),
};

export const ServiceIcon = ({ name, ...props }) => {
  const icon = icons[name] || icons.plan;
  return <span {...props}>{icon}</span>;
};

export const processIcons = ["discover", "design", "planstep", "build", "complete"];
