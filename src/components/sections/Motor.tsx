"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Photo } from "@/components/ui/Photo";
import { createCurtain, velvetLook, whenNear, type CurtainState } from "@/lib/curtain";
import { useMotion } from "@/lib/motion";

const OPEN = 0.13;
const SHUT = 0.505;
const buttons = [
  { id: "open", label: "Mở", icon: "M10 6 4 12l6 6M14 6l6 6-6 6" },
  { id: "stop", label: "Dừng", icon: "M8 6v12M16 6v12" },
  { id: "shut", label: "Đóng", icon: "m4 6 6 6-6 6M20 6l-6 6 6 6" },
] as const;
type Command = (typeof buttons)[number]["id"];

/** Rèm tự động: bấm nút thì động cơ chạy đều, cả phần trang này tối dần theo rèm. */
export function Motor({ detail = false }: { detail?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const goal = useRef<number | null>(OPEN);
  const touched = useRef(false);
  const [active, setActive] = useState<Command>("open");

  useEffect(() => {
    const s: CurtainState = { l: OPEN, r: OPEN, lt: 0, rt: 0 };
    let speed = 0;
    return whenNear(root.current!, () => createCurtain(canvas.current!, s, velvetLook, (dt) => {
      const left = goal.current === null ? 0 : goal.current - s.l;
      if (Math.abs(speed) < 0.0004 && Math.abs(left) < 0.001) return;
      // Động cơ: tăng tốc êm, chạy đều, giảm tốc khi gần tới nơi
      const want = Math.sign(left) * Math.min(0.17, Math.abs(left) * 3.2);
      speed += (want - speed) * Math.min(1, dt * 5);
      s.l = s.r = Math.min(SHUT, Math.max(OPEN, s.l + speed * dt));
      root.current?.style.setProperty("--night", `${(((s.l - OPEN) / (SHUT - OPEN)) * 100).toFixed(1)}%`);
    })?.destroy);
  }, []);

  const press = (to: Command) => {
    goal.current = to === "open" ? OPEN : to === "shut" ? SHUT : null;
    setActive(to);
  };

  // Tới nơi thì rèm tự khép một lần, như có người vừa bấm nút
  useMotion(({ ScrollTrigger }) => {
    ScrollTrigger.create({ trigger: root.current, start: "top 30%", once: true, onEnter: () => !touched.current && press("shut") });
  }, root);


  return (
    <section ref={root} id="tu-dong" className="night room" style={{ "--night": "0%" } as CSSProperties}>
      <div className="gutter grid items-center gap-10 wide:grid-cols-[1fr_1.75fr] wide:gap-[5vw]">
        <div>
          <h2 data-split className="script text-title">{detail ? "Rèm tự động: bấm nút, cả phòng dịu xuống" : "Tối, bấm một nút là cả nhà dịu xuống"}</h2>
          <p data-rise className="mt-5 max-w-[42ch] text-lead">Không cần rời ghế để kéo tấm rèm cao sát trần. Rèm tự động làm thay, bạn bấm thử điều khiển nhé.</p>
          <div role="group" aria-label="Điều khiển rèm" className="mt-9 flex w-max max-w-full gap-1 rounded-full bg-white p-2 shadow-[0_18px_40px_-14px_rgb(38_26_64/0.55)] sm:gap-2">
            {buttons.map((b) => (
              <button
                key={b.id} type="button" aria-pressed={active === b.id} onClick={() => { touched.current = true; press(b.id); }}
                className={`flex min-h-12 items-center gap-1.5 rounded-full px-2.5 font-bold min-[23rem]:gap-2 min-[23rem]:px-3.5 transition duration-300 active:scale-95 sm:px-5 ${active === b.id ? "bg-wine text-white" : "text-plum hover:bg-linen"}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5"><path d={b.icon} /></svg>
                {b.label}
              </button>
            ))}
          </div>
          {!detail && <p className="mt-9"><Link href="/rem/rem-tu-dong" className="link">Chất liệu và nơi nên dùng</Link></p>}
        </div>

        <div className="relative aspect-[4/3] overflow-clip rounded-[1.75rem] border-t-[0.6rem] border-plum-deep wide:aspect-[16/11]">
          <Photo name="scene/sheer" alt="Cửa kính lớn sau lớp voan trắng" sizes="(min-width: 1024px) 55vw, 100vw" focus="50% 100%" />
          <div aria-hidden="true" className="absolute inset-0 bg-plum-deep opacity-[calc(var(--night)*0.55)]" />
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        </div>
      </div>
    </section>
  );
}
