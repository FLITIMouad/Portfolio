function Car() {
  return (
    <g transform="translate(0 6)">
      <ellipse cx="198" cy="158" rx="157" ry="9" fill="#121328" />
      <path d="M22 94h71M5 111h60M34 79h85M319 84h62" stroke="#9584ff" strokeWidth="1.5"/>
      <path fill="url(#carsshop-ink)" d="m45 132 7-24 34-7 54-34q59-14 112 0l48 32 42 13 13 17-3 15-305 1Z"/>
      <path fill="#161730" d="m116 98 32-25q18-6 44-5l-3 29Zm84-30q26-1 48 6l39 25-92-2Z"/>
      <path d="m49 119 35-5 80-9 138 1 36 7-89 2-95 17-91 2Z" fill="#f1ebff" opacity=".5"/>
      <path d="m48 131 42-11 60 17 102-11 59-7 42 13-1 13H47Z" fill="#7254d3"/>
      <path d="m308 115 30 3 10 8-29-3Z" fill="white"/>
      <path d="m53 111 27-4-7 9-22 3Z" fill="#fc6f9c"/>
      <path d="M42 145h314" stroke="#100f25" strokeWidth="5"/>
      {[109,291].map(x => (
        <g key={x} transform={`translate(${x} 138)`}>
          <circle r="27" fill="#100f25"/><circle r="17" stroke="#c1b4ff" strokeWidth="4" fill="#2a2742"/>
          {[0,45,90,135].map(angle => <path key={angle} d="M0 -15V15" stroke="#a493db" strokeWidth="2" transform={`rotate(${angle})`}/>)}
          <circle r="5" fill="#e1dcff"/>
        </g>
      ))}
    </g>
  );
}

function Folder() {
  return (
    <g transform="rotate(-7 200 110)">
      <path d="M112 164V53q0-12 12-12h47l20 18h92q10 0 10 10v95Z" fill="#57d2be"/>
      <rect x="139" y="46" width="136" height="114" rx="7" fill="#dbfff6" transform="rotate(13 207 103)"/>
      <path d="M159 60l92 21M155 73l58 13" stroke="#8fdacb" strokeWidth="4"/>
      <path d="M105 94q-2-10 9-10h177q12 0 10 10l-12 73q-1 9-11 9H124q-9 0-10-10Z" fill="url(#avocat-cross-platform-ink)"/>
      <g fill="none" stroke="#113e49" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M202 103v52m-14 0h28m-46-40 32-6 32 6m-61 0-12 23q12 12 24 0Zm58 0-12 23q12 12 24 0Z"/>
        <path d="M162 138h22m36 0h22"/>
      </g>
    </g>
  );
}

function ConsoleArt() {
  return (
    <g transform="rotate(-5 200 110)">
      <rect x="98" y="49" width="230" height="141" rx="12" fill="#5083d6" opacity=".4"/>
      <rect x="79" y="32" width="230" height="141" rx="12" fill="#101a30" stroke="#88c6ff" strokeWidth="2"/>
      <path d="M80 60h228" stroke="#375079"/>
      {["#ff8585","#f9ce7a","#74e0bd"].map((fill,i) => <circle key={fill} cx={96+i*14} cy="46" r="4" fill={fill}/>)}
      <g fontFamily="monospace" fontSize="16">
        <text x="101" y="94" fill="#8fead1">$ <tspan fill="#d2e7ff">whoami</tspan></text>
        <text x="101" y="119" fill="#99bffe">Mouad Fliti</text>
        <text x="101" y="144" fill="#8fead1">$ ▋</text>
      </g>
    </g>
  );
}

export default function ProjectArt({ slug }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 212" className="art">
      <defs>
        <linearGradient id={slug + "-ink"} x2="0" y2="1">
          <stop stopColor="white"/><stop offset="1" stopColor="currentColor"/>
        </linearGradient>
        <pattern id={slug + "-dots"} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r=".85" fill="currentColor" opacity=".45"/>
        </pattern>
      </defs>
      <rect width="400" height="212" fill={`url(#${slug}-dots)`}/>
      {slug === "carsshop" ? <Car/> : slug === "avocat-cross-platform" ? <Folder/> : <ConsoleArt/>}
    </svg>
  );
}
