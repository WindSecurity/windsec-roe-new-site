import { useEffect, useId, useRef } from "react";

const WHITE = "#ffffff";
const BLUE = "#9ecbff";
const PURPLE = "#b7a6ff";

// One wavelength. Each path holds two, so sliding a layer by half its width loops with no seam.
const PERIOD = 720;

type Line = { y: number; amp: number; color: string; width: number; phase: number };

const layers: { name: "far" | "mid" | "near"; lines: Line[] }[] = [
  {
    name: "far",
    lines: [
      { y: 52, amp: 26, color: PURPLE, width: 1, phase: 0 },
      { y: 104, amp: 34, color: BLUE, width: 1, phase: 260 },
      { y: 160, amp: 22, color: PURPLE, width: 1, phase: 510 },
    ],
  },
  {
    name: "mid",
    lines: [
      { y: 84, amp: 30, color: BLUE, width: 1.4, phase: 420 },
      { y: 92, amp: 30, color: PURPLE, width: 0.8, phase: 470 },
      { y: 146, amp: 24, color: BLUE, width: 1.2, phase: 130 },
    ],
  },
  {
    name: "near",
    lines: [
      { y: 124, amp: 36, color: WHITE, width: 1.6, phase: 90 },
      { y: 133, amp: 36, color: BLUE, width: 0.8, phase: 130 },
      { y: 176, amp: 18, color: PURPLE, width: 1.8, phase: 560 },
    ],
  },
];

const wave = ({ y, amp }: Line) =>
  `M0 ${y} C120 ${y - amp} 240 ${y - amp} 360 ${y} S600 ${y + amp} 720 ${y} ` +
  `S960 ${y - amp} 1080 ${y} S1320 ${y + amp} 1440 ${y}`;

export function WindStreams() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<HTMLDivElement>(null);

  // Stop animating while the footer is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="wind" aria-hidden="true">
      {layers.map((layer) => (
        <div key={layer.name} className={`wind-layer wind-${layer.name}`}>
          <svg viewBox={`0 0 ${PERIOD * 2} 200`} preserveAspectRatio="none" focusable="false">
            {layer.lines.map((line, i) => {
              const gradient = `wind-${id}-${layer.name}-${i}`;
              return (
                <g key={gradient}>
                  <linearGradient
                    id={gradient}
                    gradientUnits="userSpaceOnUse"
                    x1={line.phase}
                    x2={line.phase + PERIOD}
                    y1="0"
                    y2="0"
                    spreadMethod="repeat"
                  >
                    <stop offset="0" stopColor={line.color} stopOpacity="0" />
                    <stop offset="0.6" stopColor={line.color} stopOpacity="1" />
                    <stop offset="1" stopColor={line.color} stopOpacity="0" />
                  </linearGradient>
                  {/* Soft glow under a crisp core; cheaper than an SVG blur filter. */}
                  <path d={wave(line)} stroke={`url(#${gradient})`} strokeWidth={line.width * 6} opacity="0.12" />
                  <path d={wave(line)} stroke={`url(#${gradient})`} strokeWidth={line.width} />
                </g>
              );
            })}
          </svg>
        </div>
      ))}
    </div>
  );
}
