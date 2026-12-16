// A still cousin of the home page's particle field: one shape of dots per section, drawn on the server.

export type Shape = "sphere" | "lattice" | "stack" | "network" | "ring";

const hash = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

function points(shape: Shape): [number, number, number][] {
  const out: [number, number, number][] = [];
  if (shape === "sphere") {
    for (let i = 0; i < 320; i++) {
      const y = 1 - (i / 319) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      out.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
  } else if (shape === "lattice") {
    for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) {
      if (Math.abs(x) + Math.abs(y) + Math.abs(z) < 7) out.push([x * 0.25 + z * 0.09, y * 0.25 - z * 0.07, z / 3]);
    }
  } else if (shape === "stack") {
    for (let p = 0; p < 4; p++) for (let x = 0; x < 9; x++) for (let y = 0; y < 9; y++) {
      if (x === 0 || x === 8 || y === 0 || y === 8 || (y % 2 === 0 && x < 7)) {
        out.push([x / 9 - 0.75 + p * 0.22, y / 6 - 0.75 + p * 0.1, p / 2 - 0.75]);
      }
    }
  } else if (shape === "network") {
    const nodes = Array.from({ length: 16 }, (_, i) => [hash(i + 1) * 1.8 - 0.9, hash(i + 40) * 1.8 - 0.9, hash(i + 80) * 2 - 1] as [number, number, number]);
    nodes.forEach((a, i) => {
      const b = nodes[(i + 1) % nodes.length];
      for (let k = 0; k < 18; k++) out.push([a[0] + (b[0] - a[0]) * (k / 18), a[1] + (b[1] - a[1]) * (k / 18), a[2] + (b[2] - a[2]) * (k / 18)]);
    });
  } else {
    for (let ring = 0; ring < 4; ring++) for (let i = 0; i < 90; i++) {
      const a = (i / 90) * Math.PI * 2, r = 0.34 + ring * 0.2;
      out.push([Math.cos(a) * r, Math.sin(a) * r * 0.62, Math.sin(a)]);
    }
  }
  return out;
}

export default function DotField({ shape, className = "" }: { shape: Shape; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-120 -120 240 240" className={`pointer-events-none select-none ${className}`}>
      {points(shape).map(([x, y, z], i) => (
        <circle key={i} cx={(x * 108).toFixed(1)} cy={(y * 108).toFixed(1)} r={(0.55 + (z + 1) * 0.35).toFixed(2)} fill="#2dd4bf" opacity={(0.18 + (z + 1) * 0.26).toFixed(2)} />
      ))}
    </svg>
  );
}
