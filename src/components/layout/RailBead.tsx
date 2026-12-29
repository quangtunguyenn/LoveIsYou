"use client";

import { useEffect, useRef } from "react";

/** Dấu nhận diện của logo (chữ L và trái tim) trượt trên thanh ray vàng, cho biết khách đã xem tới đâu. */
export function RailBead() {
  const bead = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    let at = 0;
    const slide = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const goal = room > 0 ? Math.min(1, window.scrollY / room) : 0;
      at += (goal - at) * 0.14;
      if (Math.abs(goal - at) < 0.0004) at = goal;
      bead.current?.style.setProperty("--at", at.toFixed(4));
      frame = at === goal ? 0 : requestAnimationFrame(slide);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(slide);
    };
    window.addEventListener("scroll", wake, { passive: true });
    wake();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return (
    <div ref={bead} aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-0 z-10 h-[3px] wide:inset-x-12">
      <span className="absolute top-1/2 left-[calc(var(--at,0)*100%)] grid size-8 -translate-x-1/2 -translate-y-[38%] place-items-center rounded-full border-[2.5px] border-amber bg-white shadow-[0_4px_10px_-2px_rgb(38_26_64/0.4)] wide:size-11">
        {/* eslint-disable-next-line @next/next/no-img-element -- dấu nhận diện nhỏ, đã nén sẵn */}
        <img src="/mark.webp" alt="" width={120} height={120} fetchPriority="low" decoding="async" className="size-[78%]" />
      </span>
    </div>
  );
}
