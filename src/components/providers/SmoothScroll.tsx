"use client";

import type Lenis from "lenis";
import { useMotion } from "@/lib/motion";
import { watchDirection } from "@/lib/one-way";

let lenis: Lenis | null = null;
let locked = false;

/** Khoá / mở cuộn trang khi có lớp phủ (menu, hộp xem ảnh). */
export const lockScroll = (on: boolean) => {
  locked = on;
  if (on) lenis?.stop();
  else lenis?.start();
};

/** Cuộn mượt tới một vị trí trên trang. */
export const scrollToY = (y: number) => (lenis ? lenis.scrollTo(y, { duration: 1.4 }) : window.scrollTo(0, y));

export function SmoothScroll() {
  useMotion(({ gsap, ScrollTrigger, Lenis }) => {
    const instance = new Lenis({ lerp: 0.1 });
    lenis = instance;
    if (locked) instance.stop();
    instance.on("scroll", ScrollTrigger.update);
    const oneWay = watchDirection({ gsap, ScrollTrigger }, instance);
    const tick = (time: number) => instance.raf(time * 1000);
    const onAnchor = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      // "#muc" và cả "/#muc" khi đang ở trang chủ: router bỏ qua nếu địa chỉ đã mang sẵn mục đó
      const href = (e.target as Element).closest?.("a")?.getAttribute("href") ?? "";
      const hash = href.startsWith("/#") && window.location.pathname === "/" ? href.slice(1) : href;
      const target = hash.startsWith("#") && document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      instance.start();
      oneWay.prepare(hash === "#top" ? null : target, 1.8);
      // Trang có thể vừa nhảy mà Lenis chưa biết (mở link có sẵn mục, nút Back): khớp lại rồi mới tính đích từ vị trí thật
      if (Math.abs(instance.animatedScroll - window.scrollY) > 1) instance.scrollTo(window.scrollY, { immediate: true, force: true });
      const head = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      instance.scrollTo(hash === "#top" ? 0 : window.scrollY + target.getBoundingClientRect().top - head, { duration: 1.8 });
    };
    document.addEventListener("click", onAnchor, true); // chạy trước router
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      document.removeEventListener("click", onAnchor, true);
      gsap.ticker.remove(tick);
      oneWay.stop();
      instance.destroy();
      lenis = null;
    };
  });
  return null;
}
