"use client";

// Films in rows, each row one kind, so like sits beside like. A card shows its still at once,
// starts a short silent loop when it is on screen, and opens the full film with sound on a click.

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

export type Film = { slug: string; title: string; kind: string; excerpt?: boolean };
export type FilmGroup = { name: string; wide?: boolean; films: Film[] };

const file = (f: Film, end: string) => `/videos/films/${f.slug}${end}`;

function Card({ film, wide, onOpen }: { film: Film; wide?: boolean; onOpen: (f: Film) => void }) {
  const box = useRef<HTMLButtonElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = box.current;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el || saving || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button ref={box} type="button" onClick={() => onOpen(film)} aria-label={`Play ${film.title}`}
      className={`group relative block w-full overflow-hidden border border-white/15 bg-black transition hover:border-teal-300 ${wide ? "aspect-video" : "aspect-[9/16]"}`}>
      <Image src={file(film, ".jpg")} alt="" fill sizes={wide ? "(max-width: 768px) 82vw, 330px" : "(max-width: 768px) 58vw, 330px"} className="object-cover" />
      {live && <video src={file(film, "-loop.mp4")} muted loop autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />}
      <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-black/60 text-white transition group-hover:bg-teal-400 group-hover:text-black">▶</span>
    </button>
  );
}

export default function FilmWall({ groups }: { groups: FilmGroup[] }) {
  const [open, setOpen] = useState<(Film & { wide?: boolean }) | null>(null);
  const [waiting, setWaiting] = useState(true);

  // a native modal dialog keeps Tab inside, closes on Escape and hands focus back
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const showModal = useCallback((d: HTMLDialogElement | null) => { if (d && !d.open) d.showModal(); }, []);

  return (
    <>
      <div className="max-w-5xl space-y-14">
        {groups.map((g) => (
          <div key={g.name}>
            <h3 className="border-t border-white/15 pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">{g.name}</h3>
            <ul className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
              {g.films.map((f) => (
                <li key={f.slug} className={`shrink-0 snap-start md:w-auto ${g.wide ? "w-[82vw]" : "w-[58vw]"}`}>
                  <Card film={f} wide={g.wide} onOpen={(x) => { setWaiting(true); setOpen({ ...x, wide: g.wide }); }} />
                  <p className="mt-3 text-base leading-snug text-white">{f.title}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-white/60">{f.kind}{f.excerpt ? " · excerpt" : ""}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {open && createPortal(
        <dialog ref={showModal} aria-label={open.title} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
          className="m-auto max-h-none max-w-none bg-transparent p-4 text-white backdrop:bg-black/90">
          {/* sized before the film arrives, so the box does not jump */}
          <video key={open.slug} src={file(open, ".mp4")} poster={file(open, ".jpg")} controls autoPlay playsInline
            onPlaying={() => setWaiting(false)} onWaiting={() => setWaiting(true)}
            className={`border border-white/20 bg-black object-contain ${open.wide ? "aspect-video w-[min(88vw,142vh)]" : "aspect-[9/16] h-[min(82vh,156vw)]"}`} />
          <div className="mt-3 flex items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
            <span role="status">{waiting ? "loading…" : `${open.title}${open.excerpt ? " · excerpt" : ""}`}</span>
            <button type="button" autoFocus onClick={(e) => e.currentTarget.closest("dialog")?.close()} className="border border-white/30 px-3 py-1 hover:border-teal-300 hover:text-teal-200">close</button>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
