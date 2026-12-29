"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

type Kit = typeof import("./gsap");

const wakeEvents = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;

/** Chờ trang tải xong và rảnh. Khách chạm hoặc cuộn sớm thì chạy ngay. */
function whenIdle() {
  return new Promise<void>((resolve) => {
    const wake = () => {
      wakeEvents.forEach((e) => window.removeEventListener(e, wake));
      resolve();
    };
    const rest = () => (window.requestIdleCallback ? window.requestIdleCallback(wake, { timeout: 1200 }) : setTimeout(wake, 200));
    wakeEvents.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    if (document.readyState === "complete") rest();
    else window.addEventListener("load", rest, { once: true });
    setTimeout(wake, 3000);
  });
}

/**
 * Khách mở trang mới thì các section phía dưới chưa được dàn (html[data-part], xem layout.tsx và globals.css).
 * Trước khi hiệu ứng đo vị trí, dàn nốt từng section, mỗi section một tác vụ ngắn để trang không khựng.
 */
async function layOutRest() {
  for (const el of document.querySelectorAll<HTMLElement>("html[data-part] :is(main > section, footer)")) {
    if (!("part" in document.documentElement.dataset)) return; // khách vừa chạm vào trang, đã dàn đủ
    el.style.contentVisibility = "visible";
    el.getBoundingClientRect();
    await new Promise((r) => setTimeout(r));
  }
  delete document.documentElement.dataset.part;
}

let line: Promise<Kit> | null = null;

/** Mỗi section khởi động trong một tác vụ riêng để không chặn thao tác của khách. */
function enqueue(job: (kit: Kit) => void) {
  line = (line ?? whenIdle().then(layOutRest).then(() => import("./gsap"))).then(async (kit) => {
    await new Promise((r) => setTimeout(r));
    try {
      job(kit);
    } catch (error) {
      console.error(error);
    }
    return kit;
  });
}

/**
 * Dùng thay cho useGSAP: GSAP nằm ngoài gói JS ban đầu, tải khi trang đã rảnh.
 * Hàm truyền vào được dọn tự động khi component gỡ ra.
 */
export function useMotion(setup: (kit: Kit) => (() => void) | void, scope?: RefObject<HTMLElement | null>) {
  const run = useEffectEvent(setup);
  useEffect(() => {
    let alive = true;
    let context: gsap.Context | undefined;
    enqueue((kit) => {
      if (alive) context = kit.gsap.context(() => run(kit), scope?.current ?? undefined);
    });
    return () => {
      alive = false;
      context?.revert();
    };
  }, [scope]);
}

/** Phải khớp với biến thể `wide:` trong globals.css. */
export const WIDE = "(min-width: 1024px) and (orientation: landscape)";
export const NARROW = `not all and ${WIDE}`;
