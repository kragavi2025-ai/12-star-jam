import type { ReactNode } from "react";

type Tone = "pink" | "blush" | "lavender" | "white";
type Variant = "corner-tr" | "corner-bl" | "center" | "arcs";

const TONES: Record<Tone, string> = {
  pink: "#fbeafd",
  blush: "#fff5fb",
  lavender: "#f6efff",
  white: "#ffffff",
};

const Sparkle = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <path
    transform={`translate(${x} ${y})`}
    d="M0 0l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"
    fill={c}
    fillOpacity=".3"
    stroke="none"
  />
);

const Dots = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g fill={c} fillOpacity=".22" stroke="none">
    {[0, 1, 2].flatMap((r) =>
      [0, 1, 2, 3].map((k) => (
        <circle key={`${r}${k}`} cx={x + k * 20} cy={y + r * 20} r="2.5" />
      ))
    )}
  </g>
);

function Art({ v }: { v: Variant }) {
  const P = "#a855f7",
    K = "#ec4899";
  if (v === "corner-tr")
    return (
      <>
        <g className="sb-rot">
          <circle cx="1260" cy="110" r="150" strokeOpacity=".22" strokeDasharray="4 9" />
        </g>
        <circle cx="1260" cy="110" r="105" strokeOpacity=".14" />
        <g className="sb-rot sb-rev">
          <circle cx="-40" cy="640" r="230" stroke={K} strokeOpacity=".2" strokeDasharray="2 10" />
        </g>
        <circle cx="-40" cy="640" r="160" stroke={K} strokeOpacity=".12" />
        <path d="M520 700 Q700 560 900 640 T1300 600" strokeOpacity=".18" strokeWidth="1.5" />
        <Dots x={980} y={560} c={P} />
      </>
    );
  if (v === "corner-bl")
    return (
      <>
        <g className="sb-rot">
          <circle cx="180" cy="600" r="150" strokeOpacity=".22" strokeDasharray="4 9" />
        </g>
        <circle cx="180" cy="600" r="105" strokeOpacity=".14" />
        <g className="sb-rot sb-rev">
          <circle cx="1480" cy="60" r="230" stroke={K} strokeOpacity=".2" strokeDasharray="2 10" />
        </g>
        <circle cx="1480" cy="60" r="160" stroke={K} strokeOpacity=".12" />
        <Dots x={1100} y={120} c={K} />
      </>
    );
  if (v === "center")
    return (
      <>
        <g className="sb-rot">
          <circle cx="720" cy="400" r="330" strokeOpacity=".2" strokeDasharray="4 10" />
        </g>
        <circle cx="720" cy="400" r="270" stroke={K} strokeOpacity=".14" />
        <g className="sb-rot sb-rev">
          <circle cx="720" cy="400" r="400" strokeOpacity=".1" strokeDasharray="1 12" />
        </g>
        <path d="M60 120Q200 40 340 110" stroke={K} strokeOpacity=".2" strokeWidth="1.5" />
        <path d="M1100 80Q1250 20 1380 120" strokeOpacity=".2" strokeWidth="1.5" />
        <Dots x={80} y={400} c={K} />
      </>
    );
  return (
    <>
      {[200, 270, 340].map((r, i) => (
        <circle key={r} cx="1440" cy="400" r={r} strokeOpacity={[0.18, 0.13, 0.09][i]} />
      ))}
      <circle cx="0" cy="0" r="180" stroke={K} strokeOpacity=".16" strokeDasharray="3 9" />
      <circle cx="0" cy="0" r="250" stroke={K} strokeOpacity=".1" />
    </>
  );
}

export default function SectionBg({
  variant = "corner-tr",
  tone = "pink",
  className = "",
  children,
}: {
  variant?: Variant;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`sb-root ${className}`} style={{ background: TONES[tone] }}>
      <svg
        className="sb-art"
        aria-hidden="true"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="#a855f7"
      >
        <Art v={variant} />
      </svg>
      <div className="sb-content" style={{ position: "relative", zIndex: 10 }}>{children}</div>
    </section>
  );
}
