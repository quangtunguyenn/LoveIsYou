"use client";

import { useEffect, useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/data/site";
import { createCurtain, velvetLook, whenNear, type CurtainState } from "@/lib/curtain";
import { NARROW, useMotion, WIDE } from "@/lib/motion";
import { pinOnce } from "@/lib/one-way";

const OPEN = { l: 0.13, r: 0.13, lt: 1, rt: 1 };
const SHUT = { l: 0.506, r: 0.506, lt: 0, rt: 0 };

/** Kết trang: đầu trang rèm vén ra, cuối trang rèm nhung khép lại. */
export function Finale() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef<CurtainState>({ ...OPEN });

  useEffect(() => whenNear(track.current!, () => createCurtain(canvas.current!, state.current, velvetLook)?.destroy), []);

  useMotion(({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    const act = () =>
      gsap
        .timeline({ paused: true, defaults: { ease: "none" } })
        .fromTo(state.current, { ...OPEN }, { ...SHUT, duration: 1, ease: "power1.inOut" }, 0)
        .fromTo("[data-end-room]", { scale: 1 }, { scale: 1.12, duration: 1 }, 0)
        .fromTo("[data-end-text] > *", { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.24, stagger: 0.07, ease: "power2.out" }, 0.86)
        .to({}, { duration: 0.12 });
    mm.add(WIDE, () => {
      const el = track.current!;
      const timeline = act();
      const trigger = ScrollTrigger.create({ trigger: el, start: "top top+=84", end: "bottom bottom", animation: timeline, scrub: 0.6 });
      const pin = pinOnce({ track: el, timeline, trigger });
      return () => pin.release();
    });
    mm.add(NARROW, () => {
      const timeline = act().duration(3.2);
      ScrollTrigger.create({ trigger: track.current, start: "top 50%", once: true, onEnter: () => timeline.play() });
    });
    return () => mm.revert();
  }, track);

  return (
    <section ref={track} className="relative bg-plum-deep wide:h-[160svh]">
      <div className="relative h-[86svh] min-h-[32rem] overflow-clip wide:sticky wide:top-(--head) wide:h-[calc(100svh-var(--head))]">
        <div data-end-room className="absolute inset-0">
          <Photo name="hero/room" alt="" sizes="100vw" focus="62% 60%" />
          <div className="absolute inset-0 bg-[#2a1c4a] opacity-70 mix-blend-multiply" />
        </div>
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        <div data-end-text className="gutter relative flex h-full flex-col items-center justify-center text-center text-cream">
          <h2 className="script text-[clamp(3.4rem,1.8rem+7vw,9rem)] leading-[1.1] [text-shadow:0_4px_30px_rgb(20_12_40/0.7)]">{site.slogan}</h2>
          <p className="mt-4 max-w-[34ch] pr-0! text-lead [text-shadow:0_1px_12px_rgb(20_12_40/0.9)]">Khung cửa còn trống thì gọi cửa hàng một tiếng, sẽ có người tới đo.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a href={`tel:${site.phone}`} className="btn px-8! text-lg">Gọi {site.phoneDisplay}</a>
            <a href={site.zalo} target="_blank" rel="noreferrer" className="link">Nhắn Zalo</a>
          </div>
        </div>
      </div>
    </section>
  );
}
