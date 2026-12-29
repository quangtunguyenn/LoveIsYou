"use client";

import Link from "next/link";
import { useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { NARROW, useMotion, WIDE } from "@/lib/motion";

const SWALLOW = "M61 16c-4-3.500-9-4.500-14-3C40 8 28 2 9 1c11 5 19 11 25 18-9 2-19 7-31 18 11-5 20-8 28-10-4 3-8 6-11 10 12-4 22-10 28-17 5-.5 9-2 13-4Z";
/** Chỗ đậu trên tấm voan (% ảnh, trùng với én thêu) và quãng bay (vw, vh). */
const birds = [
  { x: 60, y: 45, size: 4.2, fly: [-62, -58], turn: -16 },
  { x: 57, y: 54, size: 5.4, fly: [-80, -34], turn: -4 },
  { x: 78, y: 53, size: 3.4, fly: [-58, -72], turn: -24 },
  { x: 41, y: 56, size: 3.8, fly: [-52, -20], turn: 6 },
  { x: 68, y: 40, size: 3, fly: [-86, -48], turn: -10 },
];

/** Buổi sáng: đàn én thêu trên voan bay khỏi mặt vải, lướt ngang trang khi khách cuộn. */
export function Morning() {
  const root = useRef<HTMLElement>(null);
  useMotion(({ gsap, keep }) => {
    const mm = gsap.matchMedia();
    const flight = () => {
      const t = gsap.timeline();
      gsap.utils.toArray<HTMLElement>("[data-bird]").forEach((el, i) => {
        const { fly, turn } = birds[i];
        t.fromTo(el, { x: 0, y: 0, rotation: 0, scale: 0.5 }, { x: `${fly[0]}vw`, rotation: turn, scale: 1.25, duration: 1, ease: "power1.in" }, i * 0.09)
          .to(el, { y: `${fly[1]}vh`, duration: 1, ease: "sine.inOut" }, i * 0.09)
          .fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, i * 0.09)
          .to(el, { autoAlpha: 0, duration: 0.18 }, i * 0.09 + 0.84);
      });
      return t;
    };
    mm.add(WIDE, () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 45%", end: "bottom 55%", scrub: 0.8, onLeave: keep } }).add(flight());
      gsap.fromTo("[data-drift]", { yPercent: 14 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
    });
    mm.add(NARROW, () => {
      gsap.timeline({ scrollTrigger: { trigger: "[data-voile]", start: "top 45%", once: true } }).add(flight().duration(3.4));
    });
    return () => mm.revert();
  }, root);

  return (
    <section ref={root} id="voan-theu" className="relative overflow-clip bg-linear-to-b from-cream via-[#fdf3dd] to-[#e9f1f2] room">
      <div className="grid items-center gap-10 wide:grid-cols-[1fr_1.02fr] wide:gap-[4vw]">
        <div className="gutter relative z-20 wide:pr-0">
          <h2 data-split className="script text-title text-plum">Sáng, nắng đi qua tấm voan thêu</h2>
          <p data-rise className="mt-5 max-w-[42ch] text-lead">Mỗi giờ trong ngày, nhà có một thứ nắng khác nhau. Nắng sớm thì mỏng, chỉ cần một lớp voan mộc là cành lá và đàn én đã hiện lên rõ từng mũi thêu.</p>
          <p className="mt-7"><Link href="/rem/rem-voan-theu" className="link">Xem voan thêu</Link></p>
          <div data-drift className="relative mt-10 ml-[18%] hidden aspect-[1056/1200] w-[min(20vw,34svh)] rotate-3 overflow-clip rounded-2xl shadow-[0_30px_50px_-24px_rgb(38_26_64/0.6)] ring-8 ring-white wide:block">
            <Photo name="fabric/canh-la-close" alt="Tay nâng mép voan hoạ tiết cành lá" sizes="22vw" />
          </div>
        </div>
        <div data-voile className="relative ml-5 aspect-[1166/1440] max-h-[92svh] wide:ml-0 wide:w-full">
          <div data-draw className="absolute inset-0 overflow-clip rounded-l-[1.75rem]">
            <Photo name="fabric/en-room" alt="Rèm voan thêu chim én và cành lá trong nắng sớm" sizes="(min-width: 1024px) 50vw, 100vw" focus="50% 40%" />
          </div>
          {birds.map((b) => (
            <span key={b.x} data-bird aria-hidden="true" className="pointer-events-none invisible absolute z-10" style={{ left: `${b.x}%`, top: `${b.y}%`, width: `max(${b.size}vw, 2.2rem)` }}>
              <svg viewBox="0 0 64 40" className="flap block w-full -scale-x-100 fill-[#1c1930]" style={{ animationDelay: `${-b.x * 13}ms` }}><path d={SWALLOW} /></svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
