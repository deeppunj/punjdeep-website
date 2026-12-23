import { useEffect, useMemo, useRef, useState } from "react";

// Simulated spectral-domain OCT. Every column of the image is a real FFT of a noisy spectrum.
const N = 512, FFT = 2048, COLS = 180, ROWS = 150, MAX_DEPTH = 300, NOISE = 0.9;
const K0 = (2 * Math.PI) / 0.88, K1 = (2 * Math.PI) / 0.8, DK = (K1 - K0) / N;
const STEPS = [1, 2, 4, 8, 16, 32, 64];

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fft(re: Float64Array, im: Float64Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1;
    for (; j & b; b >>= 1) j ^= b;
    j ^= b;
    if (i < j) { [re[i], re[j]] = [re[j]!, re[i]!]; [im[i], im[j]] = [im[j]!, im[i]!]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = (-2 * Math.PI) / len, h = len >> 1;
    for (let k = 0; k < h; k++) {
      const c = Math.cos(a * k), s = Math.sin(a * k);
      for (let i = k; i < n; i += len) {
        const x = re[i + h]! * c - im[i + h]! * s, y = re[i + h]! * s + im[i + h]! * c;
        re[i + h] = re[i]! - x; im[i + h] = im[i]! - y; re[i]! += x; im[i]! += y;
      }
    }
  }
}

function simulate() {
  const r = rng(7), gauss = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const kc = (K0 + K1) / 2, w = (K1 - K0) / 5;
  const src = Float64Array.from({ length: N }, (_, i) => Math.exp(-((K0 + i * DK - kc) ** 2) / (2 * w * w)));
  const base = [60, 100, 140, 185, 225], dip = [30, 20, 8, 0, 0], amp = [0.5, 0.35, 0.3, 0.4, 0.25];
  return Array.from({ length: COLS }, (_, c) => {
    const u = c / (COLS - 1), bend = Math.exp(-(((u - 0.5) / 0.15) ** 2)), tilt = 10 * Math.sin(Math.PI * u);
    const layer = base.map((b, i) => b + dip[i]! * bend + tilt);
    const pts: [number, number, number][] = layer.map((z, i) => [z, amp[i]!, 0]);
    for (let i = 0; i < 40; i++) {
      const z = layer[0]! + r() * (layer[4]! - layer[0]!);
      const dense = (z > layer[1]! && z < layer[2]!) || z > layer[3]!;
      pts.push([z, (dense ? 0.11 : 0.04) * r(), 2 * Math.PI * r()]);
    }
    const sig = new Float64Array(N), noise = new Float64Array(N);
    for (const [z, a, p] of pts) for (let i = 0; i < N; i++) sig[i]! += a * Math.cos(2 * (K0 + i * DK) * z + p);
    for (let i = 0; i < N; i++) { sig[i]! *= src[i]!; noise[i] = NOISE * gauss(); }
    const f = (x: Float64Array) => {
      const re = new Float64Array(FFT), im = new Float64Array(FFT);
      re.set(x); fft(re, im); return { re, im };
    };
    return { sig, noise, S: f(sig), E: f(noise) };
  });
}

// Depth profile for one column after averaging m scans (noise falls as 1/sqrt(m)).
function profile(col: ReturnType<typeof simulate>[number], m: number) {
  const q = 1 / Math.sqrt(m), out = new Float32Array(ROWS);
  for (let j = 0; j < ROWS; j++) {
    const bin = (((j + 0.5) / ROWS) * MAX_DEPTH * FFT * DK) / Math.PI, b = Math.floor(bin), t = bin - b;
    const mag = (n: number) => Math.hypot(col.S.re[n]! + q * col.E.re[n]!, col.S.im[n]! + q * col.E.im[n]!);
    out[j] = (mag(b) * (1 - t) + mag(b + 1) * t) / 64;
  }
  return out;
}

const STOPS = [[13, 19, 21], [22, 58, 60], [52, 128, 121], [127, 209, 193], [240, 252, 248]];
function colour(v: number) {
  const x = Math.min(0.999, Math.max(0, v)) * 4, i = Math.floor(x), t = x - i;
  return STOPS[i]!.map((s, c) => s + (STOPS[i + 1]![c]! - s) * t);
}

function fit(c: HTMLCanvasElement) {
  const d = Math.min(2, window.devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
  c.width = w * d; c.height = h * d;
  const g = c.getContext("2d")!; g.scale(d, d);
  return { g, w, h };
}

export default function OctScan() {
  const [cols, setCols] = useState<ReturnType<typeof simulate> | null>(null);
  const [step, setStep] = useState(0);
  const [x, setX] = useState(128);
  const [size, setSize] = useState(0);
  const touched = useRef(false);
  const spec = useRef<HTMLCanvasElement>(null), img = useRef<HTMLCanvasElement>(null), prof = useRef<HTMLCanvasElement>(null);
  const m = STEPS[step]!;

  useEffect(() => {
    const id = window.setTimeout(() => setCols(simulate()), 30);
    const onSize = () => setSize(window.innerWidth);
    window.addEventListener("resize", onSize);
    return () => { clearTimeout(id); window.removeEventListener("resize", onSize); };
  }, []);

  // One pass from a single scan to 64, so the point is visible before anyone touches it.
  useEffect(() => {
    if (!cols) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(6); return; }
    let s = 0;
    const id = window.setInterval(() => {
      if (touched.current || s >= 6) return clearInterval(id);
      setStep(++s);
    }, 550);
    return () => clearInterval(id);
  }, [cols]);

  const image = useMemo(() => cols && cols.map((c) => profile(c, m)), [cols, m]);

  useEffect(() => {
    if (!image || !img.current) return;
    const off = document.createElement("canvas"); off.width = COLS; off.height = ROWS;
    const o = off.getContext("2d")!, d = o.createImageData(COLS, ROWS);
    image.forEach((p, c) => p.forEach((v, j) => {
      const [r, g, b] = colour(Math.pow(v, 0.62) * 1.02), i = 4 * (j * COLS + c);
      d.data[i] = r!; d.data[i + 1] = g!; d.data[i + 2] = b!; d.data[i + 3] = 255;
    }));
    o.putImageData(d, 0, 0);
    const { g, w, h } = fit(img.current);
    g.imageSmoothingEnabled = true; g.drawImage(off, 0, 0, w, h);
    const px = ((x + 0.5) / COLS) * w;
    g.fillStyle = "#E9EFED"; g.fillRect(px - 0.75, 0, 1.5, h);
  }, [image, x, size]);

  useEffect(() => {
    if (!cols || !image || !spec.current || !prof.current) return;
    const q = 1 / Math.sqrt(m), c = cols[x]!;
    let { g, w, h } = fit(spec.current);
    g.strokeStyle = "#7FD1C1"; g.lineWidth = 1.1; g.beginPath();
    for (let i = 0; i < N; i++) {
      const y = h / 2 - (c.sig[i]! + q * c.noise[i]!) * (h / 5.2);
      if (i) g.lineTo((i / (N - 1)) * w, y); else g.moveTo(0, y);
    }
    g.stroke();
    ({ g, w, h } = fit(prof.current));
    g.beginPath(); g.moveTo(0, 0);
    image[x]!.forEach((v, j) => g.lineTo(Math.min(1, v / 1.15) * (w - 2), ((j + 0.5) / ROWS) * h));
    g.lineTo(0, h); g.fillStyle = "rgba(127,209,193,.22)"; g.fill();
    g.strokeStyle = "#7FD1C1"; g.lineWidth = 1.3; g.stroke();
  }, [cols, image, m, x, size]);

  const pick = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setX(Math.min(COLS - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * COLS))));
  };
  const cap = "mb-1.5 text-sm leading-snug text-[#A3B3B0]";
  const range = "h-6 w-full cursor-pointer accent-[#7FD1C1]";

  return (
    <figure className="m-0 min-w-0 rounded-md bg-[#141C1F] p-4 text-[#E9EFED] sm:p-6">
      <p className={cap}>What the detector records at the white line</p>
      <canvas ref={spec} className="block h-16 w-full sm:h-20" aria-hidden="true" />
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_5rem] gap-3 sm:grid-cols-[minmax(0,1fr)_7.5rem]">
        <div className="flex min-w-0 flex-col justify-end">
          <p className={cap}>After a Fourier transform: depth, 0 to 300 µm</p>
          <canvas ref={img} onPointerMove={pick} onPointerDown={pick} role="img"
            aria-label={"Simulated OCT image of a five-layer sample, " + m + " scans averaged"}
            className="block h-52 w-full cursor-crosshair sm:h-72" />
        </div>
        <div className="flex min-w-0 flex-col justify-end">
          <p className={cap}>Signal</p>
          <canvas ref={prof} className="block h-52 w-full sm:h-72" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="flex justify-between"><span>Scans averaged</span><span className="tabular-nums">{m}</span></span>
          <input type="range" min={0} max={6} value={step} className={range} aria-valuetext={m + " scans"}
            onChange={(e) => { touched.current = true; setStep(+e.target.value); }} />
        </label>
        <label className="block text-sm">
          <span>Position across the sample</span>
          <input type="range" min={0} max={COLS - 1} value={x} className={range} onChange={(e) => setX(+e.target.value)} />
        </label>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-[#A3B3B0]">
        {m === 1 ? "One scan: noise hides the weaker layers. " : m + " scans: the noise is " + +Math.sqrt(m).toFixed(1) + " times smaller than in one scan. "}
        Simulated OCT signal, computed in your browser.{" "}
        <a className="text-[#7FD1C1] underline underline-offset-4" href="https://github.com/deeppunj/light-and-data/tree/main/02-fourier-oct" target="_blank" rel="noopener noreferrer">How it works</a>
      </figcaption>
    </figure>
  );
}
