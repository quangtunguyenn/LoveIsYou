"use client";

import Link from "next/link";
import { useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { NARROW, useMotion, WIDE } from "@/lib/motion";
import { pinOnce } from "@/lib/one-way";

/**
 * Rèm mái che: cuộn trang là kéo tấm rèm ngang qua giếng trời, lời giới thiệu nằm ngay trên mặt vải.
 * Điện thoại: rèm tự kéo một lần, chữ nằm dưới ảnh.
 */
export function Skylight({ detail = false }: { detail?: boolean }) {
  const track = useRef<HTMLElement>(null);

  useMotion(({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      const el = track.current!;
      const timeline = gsap
        .timeline({ paused: true, defaults: { ease: "none" } })
        .fromTo("[data-shade]", { width: "9%" }, { width: "100%", duration: 1 }, 0)
        .fromTo("[data-dim]", { opacity: 0 }, { opacity: 0.42, duration: 1 }, 0)
        .fromTo("[data-sky-text] > *", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, stagger: 0.09, duration: 0.22 }, 0.74)
        .to({}, { duration: 0.18 });
      const trigger = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", animation: timeline, scrub: 0.5 });
      const pin = pinOnce({ track: el, timeline, trigger });
      return () => pin.release();
    });
    mm.add(NARROW, () => {
      gsap.fromTo("[data-shade]", { width: "9%" }, { width: "72%", duration: 2.2, ease: "power2.inOut", scrollTrigger: { trigger: track.current, start: "top 55%", once: true } });
    });
    return () => mm.revert();
  }, track);

  return (
    <section ref={track} id="mai-che" className="relative wide:h-[230svh]">
      <div className="wide:sticky wide:top-0 wide:h-svh wide:overflow-clip">
        {/* Khung luôn giữ tỉ lệ ảnh và phủ kín màn hình, nên rèm khớp ô giếng trời ở mọi cỡ máy */}
        <div className="relative aspect-[2400/1653] w-full wide:absolute wide:top-1/2 wide:left-1/2 wide:w-[max(100vw,145.2svh)] wide:-translate-1/2">
          <Photo name="scene/skylight" alt="Giếng trời mái kính nhìn từ dưới lên, một đám mây trắng" sizes="100vw" />
          <div data-dim aria-hidden="true" className="absolute inset-0 bg-[#4a3a2a] opacity-0 mix-blend-multiply" />
          <div className="absolute top-[13.6%] right-[11.4%] bottom-[12%] left-[11.7%]">
            <div data-shade aria-hidden="true" className="shade h-full w-[60%] border-r-[0.5rem] border-white shadow-[10px_0_24px_rgb(30_40_60/0.35)]" />
          </div>
        </div>
        <div data-sky-text className="gutter pt-9 pb-(--room) wide:absolute wide:top-1/2 wide:left-1/2 wide:w-[min(62vw,60rem)] wide:-translate-1/2 wide:p-0 wide:text-center">
          <h2 className="script text-title text-plum">{detail ? "Rèm mái che: giữ trời, bớt nắng" : "Trưa nắng đứng, kéo mái che lại là dịu"}</h2>
          <p className="mt-4 max-w-[46ch] text-lead wide:mx-auto">{detail ? "Cho giếng trời và sân thượng. Trưa thì kéo kín, chiều thu gọn về một đầu là lại thấy mây." : "Rèm mái che chạy ngang dưới giếng trời, sân thượng. Bớt nóng, bớt chói, chiều thu gọn về một đầu là lại thấy mây."}</p>
          <p className="mt-7">
            {detail ? <a href="#dat-lich" className="link">Hẹn người tới xem mái nhà bạn</a> : <Link href="/rem/rem-mai-che" className="link">Chất liệu và nơi nên dùng</Link>}
          </p>
        </div>
      </div>
    </section>
  );
}
