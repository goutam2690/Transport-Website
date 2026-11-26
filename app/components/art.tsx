const paths = {
  truck: "M2 6h12v10H2zM14 9h4l4 4v3h-8M6 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z",
  ship: "M3 14l2 5c3 1 4-1 7 0s4 1 7 0l2-5-9-3zM6 12.5V7h12v5.5M10 7V3h4v4",
  plane: "M21 15v-2l-8-5V3.5a1.5 1.5 0 00-3 0V8l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5.5z",
  warehouse: "M3 21V8l9-5 9 5v13M7 21v-9h10v9M7 16h10",
  box: "M12 3l9 4.5v9L12 21l-9-4.5v-9zM3 7.5l9 4.5 9-4.5M12 12v9",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l4 2",
  pin: "M12 21s-7-6-7-11.5a7 7 0 0114 0C19 15 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  phone: "M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  arrow: "M4 12h16M14 6l6 6-6 6",
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

function Wheel({ x, y, r = 30 }: { x: number; y: number; r?: number }) {
  return (
    <g className="wheel">
      <circle cx={x} cy={y} r={r} fill="#0a0f1a" />
      <circle cx={x} cy={y} r={r * 0.55} fill="#c9d3e3" />
      <path d={`M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}`} stroke="#41506b" strokeWidth="5" />
      <circle cx={x} cy={y} r={r * 0.15} fill="#0b1b33" />
    </g>
  );
}

/** Truck drawn in a 420 x 190 box, facing right. */
export function Truck() {
  return (
    <g>
      <g className="bob">
        <rect x="0" y="10" width="280" height="125" rx="6" fill="#33ccff" />
        <path d="M0 98h280v22H0z" fill="#1b9ccc" />
        <text x="140" y="75" textAnchor="middle" fontSize="42" fontWeight="800" fill="#0b1b33" style={{ fontFamily: "var(--font-heading)" }}>SWIFTHAUL</text>
        <path d="M292 45h66l48 52v48H292z" fill="#e9eef7" />
        <path d="M308 58h43l34 39h-77z" fill="#3b5f93" />
        <rect x="394" y="116" width="14" height="14" rx="3" fill="#ffe08a" />
        <rect x="6" y="135" width="404" height="14" rx="4" fill="#26344f" />
      </g>
      <Wheel x={55} y={155} />
      <Wheel x={125} y={155} />
      <Wheel x={345} y={155} />
    </g>
  );
}

// Ten buildings span 1200 units, so a drift of 1200 loops seamlessly.
function Skyline({ y, fill, className }: { y: number; fill: string; className: string }) {
  const heights = [90, 150, 70, 190, 110, 60, 140, 100, 170, 80];
  return (
    <g className={className}>
      {[0, 1200].map((offset) =>
        heights.map((h, i) => (
          <rect key={`${offset}-${i}`} x={offset + i * 120} y={y - h} width="92" height={h} fill={fill} />
        )),
      )}
    </g>
  );
}

function Cloud({ x, y }: { x: number; y: number }) {
  return (
    <path transform={`translate(${x} ${y})`} d="M20 40a20 20 0 010-40 30 30 0 0152-6 24 24 0 0136 20 14 14 0 01-2 26z" fill="#fff" opacity="0.12" />
  );
}

export type SceneKind = "road" | "sea" | "air";

const containers = ["#33ccff", "#e8503a", "#2f9e8f", "#e9eef7", "#1b9ccc"];

/** Full-bleed animated illustration; the vehicle sits on the right so text fits on the left. */
export function Scene({ kind, focus = "xMaxYMax" }: { kind: SceneKind; focus?: string }) {
  const sky = `sky-${kind}-${focus}`;
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio={`${focus} slice`} className="absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07122a" />
          <stop offset="1" stopColor={kind === "air" ? "#c25b2e" : kind === "sea" ? "#1f6f8b" : "#35548a"} />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill={`url(#${sky})`} />
      <circle cx="960" cy="170" r="70" fill="#ffcf5c" opacity="0.85" />
      <g className="drift-slow">
        {[0, 1200].map((o) => (
          <g key={o}>
            <Cloud x={o + 120} y={120} />
            <Cloud x={o + 560} y={230} />
            <Cloud x={o + 900} y={80} />
          </g>
        ))}
      </g>
      {kind === "road" && (
        <>
          <Skyline y={590} fill="#1b3159" className="drift-slow" />
          <Skyline y={630} fill="#12233f" className="drift-mid" />
          <rect y="590" width="1200" height="110" fill="#0a1222" />
          <path className="road" d="M0 665h1200" stroke="#33ccff" strokeWidth="6" />
          <g transform="translate(640 455)"><Truck /></g>
        </>
      )}
      {kind === "sea" && (
        <>
          <g transform="translate(600 370)">
            <g className="float">
              {containers.map((c, i) => (
                <g key={c}>
                  <rect x={60 + i * 76} y="105" width="70" height="55" fill={c} />
                  {i > 0 && i < 4 && <rect x={60 + i * 76} y="46" width="70" height="55" fill={containers[4 - i]} />}
                </g>
              ))}
              <rect x="450" y="60" width="60" height="100" fill="#e9eef7" />
              <rect x="462" y="74" width="36" height="14" fill="#3b5f93" />
              <path d="M0 160h560l-55 110H55z" fill="#0b1b33" />
              <path d="M16 192h528l-10 20H26z" fill="#e8503a" />
            </g>
          </g>
          {["#14566f", "#0c3d54", "#082a3d"].map((c, i) => (
            <path key={c} className="wave" style={{ animationDuration: `${7 - i * 2}s` }} fill={c} d={`M0 ${590 + i * 38}${"q60 -34 120 0t120 0".repeat(7)}V700H0z`} />
          ))}
        </>
      )}
      {kind === "air" && (
        <>
          <Skyline y={700} fill="#2a1f3d" className="drift-slow" />
          <g transform="translate(610 270)">
            <g className="float">
              <path d="M-110 105h90M-80 135h70M-130 165h110" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
              <path d="M210 130L90 20h50l170 100z" fill="#aab8d0" />
              <path d="M20 110L-30 30h45l75 75z" fill="#1b9ccc" />
              <path d="M0 100h390c50 0 105 25 105 42s-50 33-100 33H80C40 175 10 140 0 100z" fill="#eef2f9" />
              <path d="M40 145h453c-15 18-60 30-98 30H80c-17 0-31-12-40-30z" fill="#33ccff" />
              <path d="M430 105c22 4 40 12 52 22h-52z" fill="#3b5f93" />
              {Array.from({ length: 9 }, (_, i) => (
                <circle key={i} cx={130 + i * 30} cy="124" r="6" fill="#3b5f93" />
              ))}
              <path d="M230 150L90 285h60l190-130z" fill="#cdd7e8" />
            </g>
          </g>
        </>
      )}
    </svg>
  );
}
