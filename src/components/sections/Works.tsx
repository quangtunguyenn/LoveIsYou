"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowIcon } from "@/components/icons";
import { Photo, ratioOf } from "@/components/ui/Photo";
import { works } from "@/data/content";
import { site } from "@/data/site";
import { glide, whenNear } from "@/lib/curtain";

const START = 1; // bắt đầu ở tấm thứ hai để hai bên đều có ảnh ló ra

/** Phòng trưng bày công trình: ảnh cùng chiều cao, tấm ở giữa sáng nhất. Kéo chuột, vuốt hoặc bấm mũi tên. */
export function Works() {
  const rail = useRef<HTMLUListElement>(null);
  const stop = useRef<() => void>(undefined);
  const drag = useRef<{ x: number; from: number; moved: number } | null>(null);
  const [at, setAt] = useState(START);

  const spot = (i: number) => {
    const el = rail.current!;
    const li = el.children[i] as HTMLElement;
    return li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2;
  };
  const go = (i: number) => {
    const el = rail.current!;
    const to = spot(Math.min(works.length - 1, Math.max(0, i)));
    const from = el.scrollLeft;
    stop.current?.();
    el.style.scrollSnapType = "none"; // snap sẽ giằng lại khi đang tự trượt
    stop.current = glide(720, (p) => {
      el.scrollLeft = from + (to - from) * p;
      if (p === 1) el.style.scrollSnapType = "";
    });
  };

  useEffect(() => {
    const el = rail.current!;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const width = el.clientWidth;
      const middle = el.scrollLeft + width / 2;
      const items = Array.from(el.children as HTMLCollectionOf<HTMLElement>);
      // Đo hết rồi mới ghi, để trình duyệt chỉ phải tính bố cục một lần
      const offs = items.map((li) => li.offsetLeft + li.offsetWidth / 2 - middle);
      let best = 0;
      let least = Infinity;
      items.forEach((li, i) => {
        const off = offs[i];
        const d = Math.max(-1, Math.min(1, off / (width * 0.6)));
        li.style.setProperty("--d", d.toFixed(3));
        li.style.setProperty("--far", Math.abs(d).toFixed(3));
        if (Math.abs(off) < least) [least, best] = [Math.abs(off), i];
      });
      setAt(best);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };
    return whenNear(el, () => {
      el.scrollLeft = spot(START);
      paint();
      el.addEventListener("scroll", queue, { passive: true });
      const sized = new ResizeObserver(queue);
      sized.observe(el);
      return () => {
        cancelAnimationFrame(frame);
        stop.current?.();
        el.removeEventListener("scroll", queue);
        sized.disconnect();
      };
    });
  }, []);

  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button) return; // cảm ứng đã có vuốt sẵn của trình duyệt
    stop.current?.();
    rail.current!.style.scrollSnapType = "none";
    drag.current = { x: e.clientX, from: rail.current!.scrollLeft, moved: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    d.moved = e.clientX - d.x;
    rail.current!.scrollLeft = d.from - d.moved;
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (Math.abs(d.moved) > 6) return go(Math.abs(d.moved) > 60 && spot(at) * Math.sign(d.moved) > rail.current!.scrollLeft * Math.sign(d.moved) ? at - Math.sign(d.moved) : at);
    // Bấm vào ảnh bên cạnh thì đưa ảnh đó vào giữa
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.closest("[data-work]"))?.closest<HTMLElement>("[data-work]");
    go(hit ? Number(hit.dataset.work) : at);
  };

  return (
    <section id="cong-trinh" className="overflow-clip bg-plum-deep room text-cream">
      <div className="gutter flex flex-col gap-4 wide:flex-row wide:items-end wide:justify-between">
        <h2 data-split className="script text-title">Rèm đã treo, nhà đã ở</h2>
        <p className="max-w-[40ch] text-cream/85">
          Ảnh từ các công trình của cửa hàng. Bộ mới được đăng đều trên <a href={site.facebook} target="_blank" rel="noreferrer" className="link text-cream">Facebook</a>.
        </p>
      </div>

      <ul
        ref={rail} aria-label="Công trình đã làm" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        className="mt-10 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto select-none [--H:24rem] [--max:78vw] [scrollbar-width:none] active:cursor-grabbing sm:[--H:32rem] wide:mt-10 wide:gap-8 wide:[--H:min(56svh,40rem)] wide:[--max:66vw]"
      >
        {works.map((w, i) => (
          <li
            key={w.photo} data-work={i} aria-current={i === at}
            className="relative h-(--H) w-(--w) shrink-0 snap-center overflow-clip rounded-2xl opacity-[calc(1-var(--far,0)*0.62)] [transform:scale(calc(1-var(--far,0)*0.1))] first:ml-[calc(50vw-var(--w)/2)] last:mr-[calc(50vw-var(--w)/2)] wide:rounded-[1.75rem]"
            style={{ "--w": `min(var(--max), calc(var(--H) * ${ratioOf(w.photo).toFixed(3)}))` } as CSSProperties}
          >
            {/* Ảnh trôi ngược nhẹ trong khung khi kéo */}
            <div className="absolute inset-y-0 -inset-x-[5%] [transform:translateX(calc(var(--d,0)*-4.5%))]">
              <Photo name={w.photo} alt={w.alt} sizes="(min-width: 1024px) 60vw, 80vw" className="pointer-events-none" />
            </div>
          </li>
        ))}
      </ul>

      <div className="gutter mt-7 flex items-center justify-between gap-5 wide:mt-7 wide:justify-center wide:gap-12">
        <button type="button" onClick={() => go(at - 1)} disabled={!at} aria-label="Công trình trước" className="order-2 grid size-13 shrink-0 place-items-center rounded-full border border-cream/50 transition duration-300 hover:bg-cream hover:text-plum disabled:opacity-35 wide:order-1">
          <ArrowIcon className="size-6 rotate-180" />
        </button>
        <h3 key={at} aria-live="polite" className="part script order-1 min-w-0 grow text-[1.5rem] wide:order-2 wide:w-[24ch] wide:grow-0 wide:text-center wide:text-head">{works[at].title}</h3>
        <button type="button" onClick={() => go(at + 1)} disabled={at === works.length - 1} aria-label="Công trình sau" className="order-3 mr-10 grid size-13 shrink-0 place-items-center rounded-full border border-cream/50 transition duration-300 hover:bg-cream hover:text-plum disabled:opacity-35 wide:mr-0">
          <ArrowIcon className="size-6" />
        </button>
      </div>
    </section>
  );
}
