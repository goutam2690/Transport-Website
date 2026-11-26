const paths = {
  phone: "M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zM10 19h4",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l4 2",
  pin: "M12 21s-7-6-7-11.5a7 7 0 0114 0C19 15 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3.5 3.5 3.5 14.5 0 18M12 3c-3.5 3.5-3.5 14.5 0 18",
  arrow: "M4 12h16M14 6l6 6-6 6",
  chevron: "M6 9l6 6 6-6",
  track: "M3 6l6-3 6 3 6-3v8M3 6v15l6-3 3 1.5M9 3v15M15 6v4M16 19a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM18.5 18.5L21 21",
  print: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z",
  close: "M6 6l12 12M18 6L6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
  // Large line icons
  projects: "M3 3h10v11H3zM6 3V1.5h4V3M5.5 8l2 2 3.5-4M10 14v8h12V10h-9M15 10v5l2-1.5 2 1.5v-5",
  clients: "M12 21a8 8 0 100-16 8 8 0 000 16zM4 13h16M12 5c3 3 3 13 0 16M12 5c-3 3-3 13 0 16M5 6c2-3 6-5 10-4M13 1l2.5 1-1 2.5",
  vehicles: "M5 3h14a1 1 0 011 1v13H4V4a1 1 0 011-1zM4 12h16M7 14.5h1M16 14.5h1M6 17v3h3v-3M15 17v3h3v-3M2 7v4M22 7v4",
  team: "M12 7a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8 11c0-5 8-5 8 0zM5 18a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM1 22c0-5 8-5 8 0zM19 18a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM15 22c0-5 8-5 8 0zM6 9l-1.5 2M18 9l1.5 2M10.5 21h3",
  packaging: "M3 11l9 4 9-4v7l-9 4-9-4zM12 15v7M3 11l3-3M21 11l-3-3M12 12a5 5 0 100-10 5 5 0 000 10zM7 7h10M12 2c2 3 2 7 0 10M12 2c-2 3-2 7 0 10",
  forklift: "M4 17V9h3V4h6l2 13M7 9h5v8M17 3v15h5M6.5 21a2 2 0 100-4 2 2 0 000 4zM13.5 21a2 2 0 100-4 2 2 0 000 4z",
  truck: "M2 5h13v11H2zM15 9h4l3 4v3h-7M6 19.5a2 2 0 100-4 2 2 0 000 4zM17.5 19.5a2 2 0 100-4 2 2 0 000 4z",
  ship: "M2 14h20l-3 5H5zM6 14V9h4v5M10 14v-4h4v4M14 14V8h4v6M2 22c2-1.5 3-1.5 5 0s3 1.5 5 0 3-1.5 5 0 3 1.5 5 0",
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-4", stroke = 1.6 }: { name: IconName; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// Isometric line drawings for the hero tabs, in a 110 x 80 box.
const freight = {
  road: "M8 8l14-6 58 32v20L66 60 8 28zM8 8l58 32v20M66 40l14-6M68 48l16-7 14 8v18l-14 7-16-9zM84 57v17M84 57l14-8M72 54l9 5v8l-9-5zM14 32v5a5 6 30 0010 5v-5M28 40v5a5 6 30 0010 5v-5M52 53v5a5 6 30 0010 5v-4",
  air: "M12 52c-4-4 0-8 8-7l30 5 40 14c9 4 12 10 5 11-6 1-14-1-22-4L28 58zM44 49L30 12l8-1 28 44M55 66L12 74l-4-4 28-18M18 46L10 24h7l18 24M76 62a4 3 25 108 4M48 70a4 3 25 108 3",
  sea: "M10 36c0-6 8-8 18-5l55 18c12 5 18 14 12 19-5 5-20 4-34-1L28 56C16 51 10 43 10 36zM12 42v5c2 7 8 12 18 16l33 11c14 5 29 6 34 1l1-12M20 33V20l16-7 14 6v22M20 20l14 6v10M34 26l16-7M27 14V5h7v10M28 5a3 2 0 106 0 3 2 0 10-6 0M42 24v10M46 22v10",
  warehouse: "M10 32L45 8l50 22v34L62 78 10 54zM10 32l52 22 33-24M62 54v24M25 22l52 23M35 15l52 23M25 22v10M77 45v10M72 64l14-6v14l-14 6zM72 69l14-6M20 42l10 4v8l-10-4z",
};

export type Freight = keyof typeof freight;

export function FreightIcon({ name, className }: { name: Freight; className?: string }) {
  return (
    <svg viewBox="0 0 110 85" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" className={className} aria-hidden="true">
      <path d={freight[name]} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-2xl font-bold leading-none text-white">
      <span>
        Swift<span className="text-brand">Haul</span>
      </span>
      <svg viewBox="0 0 36 36" className="size-9" fill="none" aria-hidden="true">
        <circle cx="15" cy="21" r="12" stroke="#fff" strokeWidth="2" />
        <path d="M3 21h24M15 9c6 6 6 18 0 24M15 9c-6 6-6 18 0 24" stroke="#fff" strokeWidth="1.4" />
        <path d="M27 18s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z" fill="#33ccff" />
        <circle cx="27" cy="7" r="2.5" fill="#18364f" />
      </svg>
    </span>
  );
}
