// Flat SVG illustrations recreating the artwork in the Whitepace Figma design.
// The design uses flat vector illustrations (no photos), so these are drawn in
// SVG with the design's own palette: navy #043873, blue #4F9CF9, yellow #FFE492.

export function LogoMark({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M3 8l5.5 16 4-9.5L16.5 24 22 8"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ---------- Hero: two people at a dashboard whiteboard ---------- */
export function HeroArt() {
  return (
    <svg viewBox="0 0 560 420" className="h-auto w-full" role="img" aria-label="Team working on a dashboard">
      {/* soft ground shadow */}
      <ellipse cx="280" cy="392" rx="230" ry="16" fill="#ffffff" opacity="0.08" />
      {/* whiteboard */}
      <rect x="120" y="30" width="340" height="250" rx="10" fill="#ffffff" />
      <rect x="120" y="30" width="340" height="250" rx="10" fill="none" stroke="#dbeafe" strokeWidth="2" />
      {/* pie chart */}
      <circle cx="200" cy="110" r="42" fill="#4F9CF9" />
      <path d="M200 110 L200 68 A42 42 0 0 1 236 128 Z" fill="#FFE492" />
      <path d="M200 110 L236 128 A42 42 0 0 1 200 152 Z" fill="#043873" />
      <circle cx="200" cy="110" r="16" fill="#ffffff" />
      {/* bar chart */}
      <rect x="270" y="150" width="26" height="60" rx="4" fill="#4F9CF9" />
      <rect x="306" y="120" width="26" height="90" rx="4" fill="#FFE492" />
      <rect x="342" y="165" width="26" height="45" rx="4" fill="#043873" />
      <rect x="378" y="135" width="26" height="75" rx="4" fill="#9ec5fa" />
      {/* task rows */}
      <rect x="150" y="180" width="90" height="10" rx="5" fill="#e5eefb" />
      <rect x="150" y="202" width="70" height="10" rx="5" fill="#e5eefb" />
      <rect x="150" y="224" width="84" height="10" rx="5" fill="#e5eefb" />
      <circle cx="420" cy="80" r="10" fill="#FFE492" />
      <circle cx="150" cy="80" r="8" fill="#4F9CF9" />
      {/* person 1 (blue top, yellow skirt) */}
      <g>
        <circle cx="88" cy="215" r="17" fill="#f2c29b" />
        <path d="M70 215a17 17 0 0 1 36 0c0-10-8-16-18-16s-18 6-18 16z" fill="#043873" />
        <rect x="82" y="228" width="12" height="16" fill="#f2c29b" />
        <path d="M66 240h44l6 78H60z" fill="#4F9CF9" />
        <path d="M60 318h56l8 62H54z" fill="#FFE492" />
        <path d="M104 256l20 10" stroke="#f2c29b" strokeWidth="10" strokeLinecap="round" />
      </g>
      {/* person 2 (yellow top, blue pants) */}
      <g>
        <circle cx="486" cy="215" r="17" fill="#e8b48c" />
        <path d="M468 215a17 17 0 0 1 36 0c0-10-8-16-18-16s-18 6-18 16z" fill="#212529" />
        <rect x="480" y="228" width="12" height="16" fill="#e8b48c" />
        <path d="M464 240h44l6 78h-56z" fill="#FFE492" />
        <path d="M458 318h56l4 62h-64z" fill="#4F9CF9" />
        <path d="M470 256l-20 10" stroke="#e8b48c" strokeWidth="10" strokeLinecap="round" />
      </g>
      {/* small floating chips */}
      <rect x="60" y="120" width="52" height="26" rx="13" fill="#ffffff" opacity="0.9" />
      <rect x="452" y="120" width="52" height="26" rx="13" fill="#ffffff" opacity="0.9" />
      <circle cx="76" cy="133" r="5" fill="#4F9CF9" />
      <circle cx="468" cy="133" r="5" fill="#FFE492" />
    </svg>
  )
}

/* ---------- Project Management: team at a whiteboard ---------- */
export function ProjectArt() {
  return (
    <svg viewBox="0 0 560 420" className="h-auto w-full" role="img" aria-label="Team planning a project">
      {/* light blue blob */}
      <path
        d="M280 20c110 0 220 60 220 180s-90 180-220 180-230-70-230-180S170 20 280 20z"
        fill="#dbeafe"
      />
      {/* whiteboard */}
      <rect x="180" y="50" width="260" height="150" rx="10" fill="#ffffff" />
      {/* lightbulb */}
      <circle cx="300" cy="100" r="22" fill="#FFE492" />
      <rect x="292" y="120" width="16" height="8" rx="2" fill="#043873" />
      <rect x="295" y="130" width="10" height="5" rx="2" fill="#043873" />
      {/* gear */}
      <circle cx="390" cy="95" r="16" fill="none" stroke="#4F9CF9" strokeWidth="6" strokeDasharray="6 5" />
      <circle cx="390" cy="95" r="6" fill="#4F9CF9" />
      {/* board lines */}
      <rect x="205" y="150" width="90" height="9" rx="4.5" fill="#e5eefb" />
      <rect x="205" y="168" width="64" height="9" rx="4.5" fill="#e5eefb" />
      <rect x="330" y="150" width="80" height="9" rx="4.5" fill="#e5eefb" />
      <rect x="330" y="168" width="56" height="9" rx="4.5" fill="#e5eefb" />
      {/* seated figures */}
      {[
        { x: 100, top: "#FFE492", pants: "#043873", skin: "#f2c29b" },
        { x: 180, top: "#4F9CF9", pants: "#212529", skin: "#e8b48c" },
        { x: 385, top: "#043873", pants: "#4F9CF9", skin: "#c98f6b" },
        { x: 460, top: "#FFE492", pants: "#4F9CF9", skin: "#f2c29b" },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.x + 25} cy="245" r="16" fill={p.skin} />
          <path d={`M${p.x + 9} 245a16 16 0 0 1 32 0c0-9-7-14-16-14s-16 5-16 14z`} fill="#212529" />
          <path d={`M${p.x} 268h50l4 52H${p.x - 4}z`} fill={p.top} />
          <path d={`M${p.x - 2} 320h54l2 34H${p.x - 4}z`} fill={p.pants} />
          <rect x={p.x - 14} y="300" width="80" height="8" rx="4" fill="#ffffff" opacity="0.7" />
        </g>
      ))}
      {/* standing presenter */}
      <g>
        <circle cx="285" cy="240" r="16" fill="#f2c29b" />
        <path d="M269 240a16 16 0 0 1 32 0c0-9-7-14-16-14s-16 5-16 14z" fill="#043873" />
        <path d="M260 263h50l4 60h-58z" fill="#4F9CF9" />
        <path d="M256 323h58l2 40h-62z" fill="#212529" />
        <rect x="306" y="272" width="36" height="9" rx="4.5" fill="#f2c29b" transform="rotate(-24 306 272)" />
      </g>
    </svg>
  )
}

/* ---------- Work together: avatar network ---------- */
export function NetworkArt() {
  const avatars = [
    { x: 300, y: 40, bg: "#FFE492", init: "AS" },
    { x: 408, y: 90, bg: "#4F9CF9", init: "JK" },
    { x: 452, y: 200, bg: "#043873", init: "MR" },
    { x: 408, y: 310, bg: "#7bc47f", init: "LP" },
    { x: 300, y: 360, bg: "#f2a65a", init: "TN" },
    { x: 192, y: 310, bg: "#4F9CF9", init: "SO" },
    { x: 148, y: 200, bg: "#e05252", init: "KB" },
    { x: 192, y: 90, bg: "#7bc47f", init: "DW" },
  ]
  return (
    <svg viewBox="0 0 600 400" className="h-auto w-full" role="img" aria-label="Team members connected around Whitepace">
      <circle cx="300" cy="200" r="90" fill="none" stroke="#c9d9ee" strokeWidth="2" strokeDasharray="4 8" />
      <circle cx="300" cy="200" r="160" fill="none" stroke="#c9d9ee" strokeWidth="2" strokeDasharray="4 8" />
      <circle cx="300" cy="200" r="125" fill="none" stroke="#e5eefb" strokeWidth="1.5" strokeDasharray="3 7" />
      {avatars.map((a) => (
        <g key={a.init}>
          <circle cx={a.x} cy={a.y} r="24" fill={a.bg} />
          <circle cx={a.x} cy={a.y - 5} r="8" fill="#ffffff" opacity="0.9" />
          <path d={`M${a.x - 12} ${a.y + 16} a12 10 0 0 1 24 0z`} fill="#ffffff" opacity="0.9" />
        </g>
      ))}
      <rect x="262" y="162" width="76" height="76" rx="14" fill="#ffffff" stroke="#e5eefb" strokeWidth="2" />
      <g transform="translate(278 178) scale(1.4)" color="#043873">
        <path
          d="M3 8l5.5 16 4-9.5L16.5 24 22 8"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

/* ---------- Use as Extension: browser window ---------- */
export function ExtensionArt() {
  return (
    <svg viewBox="0 0 560 420" className="h-auto w-full" role="img" aria-label="Whitepace web clipper extension">
      <rect x="60" y="50" width="440" height="300" rx="14" fill="#ffffff" stroke="#dbeafe" strokeWidth="2" />
      <rect x="60" y="50" width="440" height="46" rx="14" fill="#eef4fb" />
      <circle cx="88" cy="73" r="7" fill="#e05252" />
      <circle cx="110" cy="73" r="7" fill="#FFE492" />
      <circle cx="132" cy="73" r="7" fill="#7bc47f" />
      <rect x="160" y="62" width="220" height="22" rx="11" fill="#ffffff" />
      <rect x="176" y="69" width="120" height="8" rx="4" fill="#c9d9ee" />
      {/* puzzle piece: body + top knob + left knob, notch cut on the right */}
      <rect x="250" y="160" width="76" height="76" rx="14" fill="#4F9CF9" />
      <circle cx="288" cy="160" r="14" fill="#4F9CF9" />
      <circle cx="250" cy="198" r="14" fill="#4F9CF9" />
      <circle cx="326" cy="198" r="14" fill="#ffffff" />
      <circle cx="318" cy="190" r="26" fill="#FFE492" />
      <path d="M310 190l6 6 12-12" stroke="#043873" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* content lines */}
      <rect x="100" y="270" width="360" height="12" rx="6" fill="#e5eefb" />
      <rect x="100" y="296" width="300" height="12" rx="6" fill="#e5eefb" />
      <rect x="100" y="322" width="330" height="12" rx="6" fill="#e5eefb" />
    </svg>
  )
}

/* ---------- Customise: app window with themes ---------- */
export function CustomizeArt() {
  return (
    <svg viewBox="0 0 560 420" className="h-auto w-full" role="img" aria-label="Customizable Whitepace workspace">
      <rect x="70" y="40" width="420" height="320" rx="14" fill="#ffffff" stroke="#dbeafe" strokeWidth="2" />
      <rect x="70" y="40" width="420" height="40" rx="14" fill="#043873" />
      <circle cx="96" cy="60" r="6" fill="#FFE492" />
      <circle cx="116" cy="60" r="6" fill="#4F9CF9" />
      <circle cx="136" cy="60" r="6" fill="#ffffff" opacity="0.6" />
      {/* theme swatches */}
      {["#043873", "#4F9CF9", "#FFE492", "#7bc47f", "#e05252"].map((c, i) => (
        <circle key={c} cx={120 + i * 52} cy="120" r="18" fill={c} stroke="#fff" strokeWidth="3" />
      ))}
      <circle cx="120" cy="120" r="18" fill="none" stroke="#043873" strokeWidth="2" strokeDasharray="3 3" />
      {/* editor lines */}
      <rect x="100" y="170" width="360" height="12" rx="6" fill="#e5eefb" />
      <rect x="100" y="196" width="300" height="12" rx="6" fill="#e5eefb" />
      <rect x="100" y="222" width="330" height="12" rx="6" fill="#e5eefb" />
      <rect x="100" y="248" width="240" height="12" rx="6" fill="#e5eefb" />
      {/* toggles */}
      <rect x="100" y="292" width="56" height="28" rx="14" fill="#4F9CF9" />
      <circle cx="140" cy="306" r="10" fill="#fff" />
      <rect x="180" y="292" width="56" height="28" rx="14" fill="#dbeafe" />
      <circle cx="196" cy="306" r="10" fill="#fff" />
      <rect x="260" y="292" width="56" height="28" rx="14" fill="#FFE492" />
      <circle cx="300" cy="306" r="10" fill="#fff" />
      <rect x="360" y="292" width="100" height="28" rx="8" fill="#043873" />
      <rect x="372" y="302" width="60" height="8" rx="4" fill="#fff" opacity="0.8" />
    </svg>
  )
}

/* ---------- 100% your data: shield + lock ---------- */
export function DataArt() {
  return (
    <svg viewBox="0 0 560 420" className="h-auto w-full" role="img" aria-label="Your data is protected">
      <circle cx="280" cy="200" r="150" fill="#eef4fb" />
      <circle cx="280" cy="200" r="150" fill="none" stroke="#dbeafe" strokeWidth="2" strokeDasharray="4 8" />
      <path
        d="M280 80l95 38v74c0 66-42 112-95 132-53-20-95-66-95-132v-74z"
        fill="#4F9CF9"
      />
      <path
        d="M280 104l71 28v56c0 50-31 84-71 99-40-15-71-49-71-99v-56z"
        fill="#ffffff"
      />
      <path d="M250 196l22 22 44-46" stroke="#4F9CF9" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* lock chip */}
      <rect x="400" y="290" width="72" height="72" rx="16" fill="#043873" />
      <rect x="422" y="316" width="28" height="26" rx="5" fill="#FFE492" />
      <path d="M428 316v-10a8 8 0 0 1 16 0v10" stroke="#FFE492" strokeWidth="5" fill="none" />
      {/* key chip */}
      <rect x="88" y="290" width="72" height="72" rx="16" fill="#FFE492" />
      <circle cx="118" cy="318" r="12" fill="none" stroke="#043873" strokeWidth="5" />
      <path d="M128 328l18 18M140 334l6-6M146 340l6-6" stroke="#043873" strokeWidth="5" strokeLinecap="round" />
      {/* small dots */}
      <circle cx="120" cy="90" r="10" fill="#FFE492" />
      <circle cx="450" cy="110" r="8" fill="#4F9CF9" />
      <circle cx="470" cy="250" r="6" fill="#FFE492" />
    </svg>
  )
}

/* ---------- Favorite apps: grid of app tiles ---------- */
export function AppsArt() {
  const tiles = [
    { bg: "#4F9CF9", label: "S", sub: "Slack" },
    { bg: "#043873", label: "G", sub: "Drive" },
    { bg: "#FFE492", label: "Z", sub: "Zapier" },
    { bg: "#e05252", label: "T", sub: "Trello" },
    { bg: "#7bc47f", label: "N", sub: "Notion" },
    { bg: "#f2a65a", label: "F", sub: "Figma" },
    { bg: "#9b7ede", label: "A", sub: "Asana" },
    { bg: "#212529", label: "D", sub: "Dropbox" },
    { bg: "#4F9CF9", label: "M", sub: "Meet" },
  ]
  return (
    <div className="grid grid-cols-3 gap-5" role="img" aria-label="App integrations">
      {tiles.map((t) => (
        <div
          key={t.sub}
          className="flex aspect-square flex-col items-center justify-center rounded-2xl shadow-lg"
          style={{ backgroundColor: t.bg }}
        >
          <span className="text-3xl font-extrabold text-white">{t.label}</span>
          <span className="mt-1 text-xs font-medium text-white/85">{t.sub}</span>
        </div>
      ))}
    </div>
  )
}
