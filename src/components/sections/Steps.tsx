"use client";

import { useRef } from "react";
import { steps } from "@/data/content";
import { useMotion, WIDE } from "@/lib/motion";

const waves = [0, 20, 40].map((y) => `M-40 ${70 + y}C220 ${-30 + y} 380 ${230 + y} 640 ${130 + y}S1080 ${-20 + y} 1480 ${110 + y}`);

/** Bốn bước làm việc nằm dọc theo dải lụa của logo; dải lụa được vẽ dần khi cuộn. */
export function Steps() {
  const root = useRef<HTMLElement>(null);
  useMotion(({ gsap, keep }) => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      gsap.fromTo("[data-wave]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 62%", end: "center 52%", scrub: 0.5, onLeave: keep } });
    });
    return () => mm.revert();
  }, root);

  return (
    <section ref={root} id="quy-trinh" className="overflow-clip room">
      <h2 data-split className="script gutter text-title text-plum">Từ tin nhắn đến tấm rèm</h2>
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" fill="none" strokeWidth={9} aria-hidden="true" className="mt-6 h-28 w-full wide:h-56">
        {waves.map((d, i) => (
          <path key={d} d={d} data-wave pathLength={1} strokeDasharray={1} stroke={i ? "var(--color-wine)" : "var(--color-amber)"} />
        ))}
      </svg>
      <ol data-rise="children" className="gutter mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 wide:mt-10 wide:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4 wide:block">
            <span className="script w-9 shrink-0 text-[2.5rem] leading-none text-wine wide:text-[3.5rem]">{i + 1}</span>
            <div>
              <h3 className="text-xl font-bold text-plum wide:mt-4">{s.title}</h3>
              <p className="mt-1.5 max-w-[36ch] text-soft">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
