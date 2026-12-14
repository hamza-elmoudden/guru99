/** Inline SVG flags (3:2 viewBox, Switzerland centred on its square) for the testimonials and countries sections. */
export type FlagCode = "FR" | "GB" | "BE" | "ES" | "NL" | "DE" | "CH" | "IT" | "AT" | "PL" | "FI" | "SE" | "NO" | "DK";

function Vertical({ colors }: { colors: [string, string, string] }) {
  return (
    <>
      {colors.map((c, i) => (
        <rect key={i} x={i * 20} width="20" height="40" fill={c} />
      ))}
    </>
  );
}

function Horizontal({ colors }: { colors: [string, string, string] }) {
  return (
    <>
      {colors.map((c, i) => (
        <rect key={i} y={(i * 40) / 3} width="60" height={40 / 3 + 0.1} fill={c} />
      ))}
    </>
  );
}

/** Off-centre cross shared by the Nordic flags; `inner` adds Norway's second cross. */
function Nordic({ field, cross, inner }: { field: string; cross: string; inner?: string }) {
  return (
    <>
      <rect width="60" height="40" fill={field} />
      <path d="M22 0v40M0 20h60" stroke={cross} strokeWidth="10" />
      {inner && <path d="M22 0v40M0 20h60" stroke={inner} strokeWidth="5" />}
    </>
  );
}

const FLAGS: Record<FlagCode, React.ReactNode> = {
  FR: <Vertical colors={["#002654", "#fff", "#ce1126"]} />,
  BE: <Vertical colors={["#000", "#fdda24", "#ef3340"]} />,
  NL: <Horizontal colors={["#ae1c28", "#fff", "#21468b"]} />,
  DE: <Horizontal colors={["#000", "#dd0000", "#ffce00"]} />,
  IT: <Vertical colors={["#009246", "#fff", "#ce2b37"]} />,
  AT: <Horizontal colors={["#c8102e", "#fff", "#c8102e"]} />,
  PL: (
    <>
      <rect width="60" height="40" fill="#fff" />
      <rect y="20" width="60" height="20" fill="#dc143c" />
    </>
  ),
  FI: <Nordic field="#fff" cross="#002f6c" />,
  SE: <Nordic field="#006aa7" cross="#fecc02" />,
  NO: <Nordic field="#ba0c2f" cross="#fff" inner="#00205b" />,
  DK: <Nordic field="#c8102e" cross="#fff" />,
  ES: (
    <>
      <rect width="60" height="40" fill="#aa151b" />
      <rect y="10" width="60" height="20" fill="#f1bf00" />
    </>
  ),
  CH: (
    <>
      <rect width="60" height="40" fill="#da291c" />
      <rect x="26.5" y="8" width="7" height="24" fill="#fff" />
      <rect x="18" y="16.5" width="24" height="7" fill="#fff" />
    </>
  ),
  GB: (
    <>
      <clipPath id="flag-gb-clip">
        <path d="M30 20h30v20zv20H0zH0V0zV0h30z" />
      </clipPath>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40m0-40L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40m0-40L0 40" stroke="#c8102e" strokeWidth="4" clipPath="url(#flag-gb-clip)" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="7" />
    </>
  ),
};

export function hasFlag(code: string): code is FlagCode {
  return Object.hasOwn(FLAGS, code);
}

export function CountryFlag({ code, className }: { code: FlagCode; className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      {FLAGS[code]}
    </svg>
  );
}
