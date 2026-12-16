import Link from "next/link";
import DotField from "@/components/dot-field";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-6">
      <DotField shape="ring" className="h-40 w-40" />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal-300/90">404</p>
      <h1 className="mt-4 text-5xl font-medium tracking-[-0.04em] md:text-7xl">Nothing at this address.</h1>
      <p className="mt-5 text-lg text-white/70">The page may have moved.</p>
      <Link href="/" className="mt-8 inline-block bg-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition hover:bg-teal-300">Back to the start</Link>
    </div>
  );
}
