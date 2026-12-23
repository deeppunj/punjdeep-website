import { useEffect, useMemo, useRef, useState } from "react";

// Chip-to-chip misalignment loss (dB) from the repo's mode solver, 250 nm tips.
// Rows: offset across the chip, columns: vertical offset, 0 to 1.2 um in 0.2 um steps.
const LOSS = [[0.0,0.15,0.46,0.89,1.39,1.95,2.57],[0.15,0.29,0.58,0.98,1.47,2.02,2.63],[0.47,0.58,0.84,1.21,1.67,2.2,2.79],[0.89,0.99,1.21,1.55,1.97,2.47,3.04],[1.39,1.47,1.67,1.97,2.36,2.82,3.36],[1.95,2.02,2.19,2.47,2.82,3.25,3.76],[2.56,2.62,2.78,3.03,3.36,3.76,4.24]];
const DRAWS = 2000, VIEW = 2.2;

const loss = (dx: number, dy: number) => {
  const a = Math.abs(dx) / 0.2, b = Math.abs(dy) / 0.2;
  if (a >= 6 || b >= 6) return 99;
  const i = Math.floor(a), j = Math.floor(b), t = a - i, u = b - j;
  return (LOSS[i]![j]! * (1 - u) + LOSS[i]![j + 1]! * u) * (1 - t) + (LOSS[i + 1]![j]! * (1 - u) + LOSS[i + 1]![j + 1]! * u) * t;
};
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
const draw = (): [number, number][] => Array.from({ length: DRAWS }, () => [gauss(), gauss()]);

export default function CouplerYield() {
  const [sigma, setSigma] = useState(0.5);
  const [unit, setUnit] = useState<[number, number][]>([]);
  const [size, setSize] = useState(0);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setUnit(draw());
    const f = () => setSize(window.innerWidth);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  const chips = useMemo(() => unit.map(([a, b]) => ({ x: a * sigma, y: b * sigma, ok: loss(a * sigma, b * sigma) <= 1 })), [unit, sigma]);
  const pass = chips.length ? Math.round((100 * chips.filter((c) => c.ok).length) / chips.length) : 0;

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const d = Math.min(2, window.devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
    c.width = w * d; c.height = h * d;
    const g = c.getContext("2d")!; g.scale(d, d);
    const s = h / (2 * VIEW);
    for (const p of chips) {
      g.fillStyle = p.ok ? "#7FD1C1" : "rgba(224,138,106,.6)";
      g.beginPath(); g.arc(w / 2 + p.x * s, h / 2 - p.y * s, 1.6, 0, 7); g.fill();
    }
    g.strokeStyle = "#E9EFED"; g.lineWidth = 1.5; g.beginPath();
    for (let a = 0; a <= 180; a++) {
      const q = (a * Math.PI) / 90; let r = 0;
      while (r < 1.6 && loss(r * Math.cos(q), r * Math.sin(q)) <= 1) r += 0.005;
      const X = w / 2 + r * s * Math.cos(q), Y = h / 2 - r * s * Math.sin(q);
      if (a) g.lineTo(X, Y); else g.moveTo(X, Y);
    }
    g.stroke();
    g.fillStyle = "#E9EFED"; g.fillRect(16, h - 18, s, 2); g.font = "13px sans-serif"; g.fillText("1 µm", 16, h - 25);
  }, [chips, size]);

  return (
    <figure className="m-0 grid gap-6 rounded-md bg-[#141C1F] p-4 text-[#E9EFED] sm:p-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
      <canvas ref={ref} className="block h-72 w-full sm:h-80" role="img" aria-label={pass + "% of simulated chips land within the 1 dB limit"} />
      <div>
        <p className="editorial-title text-5xl tabular-nums" aria-live="polite">{pass}%</p>
        <p className="mt-2 leading-relaxed text-[#A3B3B0]">of 2,000 simulated chips stay within a 1 dB coupling loss</p>
        <label className="mt-6 block text-sm">
          <span className="flex justify-between gap-3"><span>Placement scatter (standard deviation)</span><span className="whitespace-nowrap tabular-nums">{sigma.toFixed(2)} µm</span></span>
          <input type="range" min={0.1} max={1.5} step={0.05} value={sigma} onChange={(e) => setSigma(+e.target.value)} className="h-6 w-full cursor-pointer accent-[#7FD1C1]" />
        </label>
        <button type="button" onClick={() => setUnit(draw())} className="mt-3 min-h-10 rounded-md border border-[#3A4A4E] px-4 text-sm hover:border-[#7FD1C1]">Place new chips</button>
        <figcaption className="mt-4 text-sm leading-relaxed text-[#A3B3B0]">Each dot is one chip. Inside the white line it passes. Simulation only, using the loss values from the project's mode solver.</figcaption>
      </div>
    </figure>
  );
}
