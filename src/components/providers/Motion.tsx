"use client";

import { useMotion, WIDE } from "@/lib/motion";

/**
 * Hiệu ứng cuộn dùng chung, gắn bằng thuộc tính HTML nên section vẫn là Server Component:
 *   data-split   chữ trồi lên theo từng từ
 *   data-rise    khối trượt lên và hiện dần ("children": các con nối đuôi nhau)
 *   data-draw    khung ảnh mở ra từ giữa sang hai bên như vén rèm
 *   data-fill    đoạn chữ sáng dần từng từ theo cuộn
 *   data-veil    mảnh vải che ảnh, mở ra theo cách từng loại rèm chạy (Types.tsx)
 * Trạng thái ẩn chỉ do JS đặt nên nếu JS lỗi, nội dung vẫn hiện đủ. Màn hình nhỏ hiện nội dung ngay.
 */
export function Motion() {
  useMotion(({ gsap, ScrollTrigger, SplitText, keep }) => {
    let alive = true;
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh());

    const mm = gsap.matchMedia();
    mm.add(WIDE, (_, contextSafe) => {
      const all = (s: string) => gsap.utils.toArray<HTMLElement>(s);
      const splits: InstanceType<typeof SplitText>[] = [];
      let on = true;
      const once = (trigger: HTMLElement, tween: gsap.core.Tween | gsap.core.Timeline, start = "top 86%") =>
        ScrollTrigger.create({ trigger, start, once: true, onEnter: () => tween.play() });

      all("[data-rise]").forEach((el) => {
        const t = el.dataset.rise === "children" ? Array.from(el.children) : el;
        once(el, gsap.from(t, { y: 44, autoAlpha: 0, duration: 1.1, stagger: 0.09, paused: true, clearProps: "transform" }), "top 90%");
      });

      all("[data-draw]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ paused: true });
        tl.from(el, { clipPath: "inset(0% 49% 0% 49%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" });
        if (img) tl.from(img, { scale: 1.18, duration: 1.9, ease: "expo.out", clearProps: "transform" }, 0.35);
        once(el, tl, "top 84%");
      });

      all("[data-veil]").forEach((el) => {
        const parts = Array.from(el.children);
        const tl = gsap.timeline({ paused: true, defaults: { duration: 1.3, ease: "power3.inOut" }, onComplete: () => void gsap.set(el, { autoAlpha: 0 }) });
        gsap.set(el, { visibility: "visible" });
        const halves = (vars: gsap.TweenVars = {}) => tl.to(parts[0], { scaleX: 0, transformOrigin: "0 50%", ...vars }, 0).to(parts[1], { scaleX: 0, transformOrigin: "100% 50%", ...vars }, 0);
        switch (el.dataset.veil) {
          case "rem-cau-vong": tl.to(parts, { scaleY: 0, stagger: 0.05, transformOrigin: "50% 0" }); break;
          case "rem-tu-dong": halves({ duration: 1.8, ease: "power1.inOut" }); break;
          case "rem-mai-che": tl.to(parts, { scaleX: 0, transformOrigin: "0 50%", duration: 1.6 }); break;
          case "rem-voan-theu": tl.to(parts, { autoAlpha: 0, duration: 1.9, ease: "sine.inOut" }); break;
          case "rem-vintage": halves(); break;
          default: halves(); tl.to(parts[2], { autoAlpha: 0, duration: 1.2 }, 0.8);
        }
        once(el, tl, "top 78%");
      });

      // Tách chữ sau khi font web sẵn sàng để không lệch dòng
      const splitText = contextSafe!(() => {
        if (!on) return;
        all("[data-fill]").forEach((el) => {
          const split = SplitText.create(el, { type: "words", aria: "none" });
          splits.push(split);
          gsap.fromTo(split.words, { opacity: 0.16 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.4, onLeave: keep } });
        });
        all("[data-split]").forEach((el) => {
          const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "sp", aria: "none" });
          splits.push(split);
          once(el, gsap.from(split.words, { yPercent: 115, rotate: 5, transformOrigin: "0 100%", duration: 1.2, ease: "expo.out", stagger: 0.07, paused: true }));
        });
      });
      document.fonts.ready.then(() => splitText());

      return () => {
        on = false;
        splits.forEach((s) => s.revert());
      };
    });
    return () => {
      alive = false;
      mm.revert();
    };
  });
  return null;
}
