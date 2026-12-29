"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { PinIcon } from "@/components/icons";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/data/site";
import { createCurtain, glide, linenLook, type CurtainState } from "@/lib/curtain";
import { useMotion, WIDE } from "@/lib/motion";
import { pinOnce } from "@/lib/one-way";

const LEFT = 0.49;

/**
 * Tấm rèm lanh treo từ thanh header. Cánh trái mang lời chào; cuộn xuống thì rèm được vén và buộc lại,
 * lộ ra căn phòng thật do cửa hàng làm. Điện thoại: rèm tự mở một lần khi vào trang, không giữ cuộn.
 */
export function Hero() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cloth = useRef<HTMLDivElement>(null);
  const state = useRef<CurtainState>({ l: LEFT, r: 0.515, lt: 0, rt: 0 });

  useEffect(() => {
    const s = state.current;
    const wide = window.matchMedia(WIDE).matches;
    Object.assign(s, { l: wide ? LEFT : 0.505, r: 0.515, lt: 0, rt: 0 });
    let stop = () => {};
    const open = () => glide(2600, (p) => {
      s.r = 0.515 + ((wide ? 0.12 : 0.2) - 0.515) * p;
      s.rt = Math.max(0, p * 1.6 - 0.6);
      if (!wide) {
        s.l = 0.505 + (0.2 - 0.505) * p;
        s.lt = s.rt;
      }
    });
    // Tay lướt qua thì nếp vải bị đẩy theo rồi tự trở về
    const touch = { x: 0, y: 0, push: 0 };
    s.touch = touch;
    const curtain = createCurtain(canvas.current!, s, linenLook, (dt) => {
      touch.push *= Math.exp(-dt * 2.6);
    }, () => {
      cloth.current!.style.display = "none";
      stop = open();
    });
    if (!curtain) return;
    const onMove = (e: PointerEvent) => {
      const box = canvas.current!.getBoundingClientRect();
      touch.x = (e.clientX - box.left) / box.width;
      touch.y = (e.clientY - box.top) / box.height;
      touch.push = Math.max(-0.42, Math.min(0.42, touch.push + e.movementX * 0.0035));
    };
    const area = track.current!;
    if (wide) area.addEventListener("pointermove", onMove);
    return () => {
      stop();
      area.removeEventListener("pointermove", onMove);
      curtain.destroy();
    };
  }, []);

  useMotion(({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      const el = track.current!;
      const timeline = gsap
        .timeline({ paused: true, defaults: { ease: "none" } })
        .fromTo(state.current, { l: LEFT, lt: 0 }, { l: 0.15, lt: 1, duration: 1, ease: "power1.inOut", immediateRender: false }, 0)
        .fromTo("[data-hero-text]", { scaleX: 1, autoAlpha: 1 }, { scaleX: 0.4, autoAlpha: 0, duration: 0.42 }, 0)
        .fromTo("[data-hero-room]", { scale: 1.1 }, { scale: 1, duration: 1.2 }, 0)
        .fromTo("[data-hero-note]", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.8);
      const trigger = ScrollTrigger.create({ trigger: el, start: "top top+=84", end: "bottom bottom", animation: timeline, scrub: 0.6 });
      const pin = pinOnce({ track: el, timeline, trigger, rewindAtTop: true });
      return () => pin.release();
    });
    return () => mm.revert();
  }, track);

  return (
    <section ref={track} id="top" className="relative wide:h-[210svh]">
      <div className="wide:sticky wide:top-(--head) wide:h-[calc(100svh-var(--head))] wide:overflow-clip">
        <div className="relative h-[44svh] min-h-72 overflow-clip wide:absolute wide:inset-0 wide:h-auto">
          <div data-hero-room className="absolute inset-0 wide:scale-110">
            <Photo name="hero/room" alt="Phòng khách căn hộ với rèm xám hai lớp và voan trắng do Love is You thi công" sizes="100vw" focus="62% 60%" priority />
          </div>
          <div ref={cloth} aria-hidden="true">
            <div className="cloth cloth-off absolute inset-y-0 right-0 w-1/2" />
            <div className="cloth absolute inset-y-0 left-0 hidden w-[49%] wide:block" />
          </div>
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        </div>

        <div data-hero-text className="gutter relative origin-left pt-9 pb-4 wide:absolute wide:inset-y-0 wide:left-0 wide:flex wide:w-[46%] wide:flex-col wide:justify-center wide:py-0 wide:pr-0">
          <h1 className="script text-hero leading-[1.12] text-plum">Về nhà thôi, rèm đã vén&nbsp;sẵn</h1>
          <p className="mt-5 max-w-[34ch] text-lead wide:mt-7">Rèm thiết kế cho nhà ở Hà Nội. Đo tận nơi, may theo khung cửa, lắp xong là ở.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 wide:mt-9">
            <Link href="/#dat-lich" className="btn">Đặt lịch đo tại nhà</Link>
            <Link href="/#loai-rem" className="link">Xem các loại rèm</Link>
          </div>
          <p className="mt-8 flex max-w-[44ch] items-start gap-2.5 wide:mt-11">
            <PinIcon className="mt-0.5 size-6 shrink-0 text-wine" />
            <span>Cửa hàng ở <a href={site.maps} target="_blank" rel="noreferrer" className="font-bold hover:text-wine">số 5 Phùng Khắc Khoan</a>, <a href={site.facebook} target="_blank" rel="noreferrer" className="font-bold hover:text-wine">{site.followers} người theo dõi</a> trên Facebook</span>
          </p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-10 hidden justify-center wide:flex">
          <p data-hero-note className="invisible rounded-full bg-plum px-7 py-3.5 font-semibold text-cream">Căn hộ thật, rèm xám hai lớp do Love is You làm</p>
        </div>
      </div>
    </section>
  );
}
