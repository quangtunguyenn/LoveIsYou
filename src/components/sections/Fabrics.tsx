"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { fabrics, swatchOf, textureOf } from "@/data/content";
import { choose } from "@/lib/chosen";
import { createCurtain, fabricLook, whenNear, type CurtainState } from "@/lib/curtain";

const OPEN = { width: 0.27, tie: 1 };
const SHUT = { width: 0.506, tie: 0 };
const FIRST = 0;
const mid = (fabrics.length - 1) / 2;

/**
 * Phòng thử rèm: hoạ tiết trên rèm lấy từ ảnh chụp mẫu vải thật của cửa hàng.
 * Chọn mẫu khác thì rèm khép lại, vải mới thả xuống, rồi mở ra căn phòng treo đúng mẫu đó.
 */
export function Fabrics() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const goal = useRef(OPEN);
  const wear = useRef<(i: number) => void>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [at, setAt] = useState(FIRST);
  const [shown, setShown] = useState(FIRST);
  const [shut, setShut] = useState(false);
  const [flat, setFlat] = useState(false); // máy không có WebGL

  useEffect(() => {
    const s: CurtainState = { l: SHUT.width, r: SHUT.width, lt: 0, rt: 0 };
    const stop = whenNear(stage.current!, () => {
      const curtain = createCurtain(canvas.current!, s, fabricLook, (dt) => {
        const k = 1 - Math.exp(-dt * 4.2);
        s.l = s.r += (goal.current.width - s.l) * k;
        s.lt = s.rt += (goal.current.tie - s.lt) * k;
      });
      if (!curtain) return setFlat(true);
      wear.current = (i) => curtain.wear(textureOf(fabrics[i].id), fabrics[i].size);
      wear.current(FIRST);
      return curtain.destroy;
    });
    return () => {
      clearTimeout(timer.current);
      stop();
    };
  }, []);

  const move = (close: boolean) => {
    goal.current = close ? SHUT : OPEN;
    setShut(close);
  };
  const pick = (i: number) => {
    if (i === at) return;
    clearTimeout(timer.current);
    setAt(i);
    move(true);
    wear.current?.(i);
    timer.current = setTimeout(() => {
      setShown(i);
      move(false);
    }, 1250);
  };
  const toggle = () => {
    clearTimeout(timer.current);
    setShown(at);
    move(!shut);
  };

  const f = fabrics[at];
  return (
    <section id="mau-vai" className="pt-(--room)">
      <div className="gutter flex flex-col gap-5 pb-10 wide:flex-row wide:items-end wide:justify-between wide:pb-14">
        <h2 data-split className="script max-w-[17ch] text-title text-plum">Rèm vintage: chọn vải, treo thử lên cửa</h2>
        <p data-rise className="max-w-[42ch] text-lead text-soft">Bảy mẫu dưới đây chụp từ cuốn vải ở cửa hàng. Bấm vào mẫu nào, rèm thay sang mẫu đó. <Link href="/rem/rem-vintage" className="link text-ink">Xem rèm vintage</Link></p>
      </div>

      <div ref={stage} className="relative flex flex-col wide:h-[calc(100svh-var(--head))] wide:min-h-[36rem]">
        <div className="relative h-[60svh] min-h-[23rem] overflow-clip bg-linen wide:h-auto wide:min-h-0 wide:flex-1">
          <Photo name="scene/garden" alt="" sizes="100vw" focus="50% 20%" />
          {/* Khung cửa sổ gỗ sơn trắng */}
          <div aria-hidden="true" className="absolute inset-0">
            {["left-[33.3%]", "left-[66.6%]"].map((x) => <span key={x} className={`absolute inset-y-0 ${x} w-3 -translate-x-1/2 bg-linear-to-r from-[#d9cdb9] via-white to-[#e6dccb] wide:w-5`} />)}
            <span className="absolute inset-x-0 top-[30%] h-3 bg-linear-to-b from-white to-[#d9cdb9] wide:h-4" />
          </div>

          <figure className="absolute isolate inset-x-0 top-[9%] mx-auto aspect-[3/4] h-[54%] wide:top-[7%] wide:h-[69%]">
            <div className="absolute inset-0 overflow-clip rounded-lg bg-linen shadow-[0_30px_50px_-18px_rgb(38_26_64/0.55)] ring-[6px] ring-white wide:ring-[10px]">
              {/* Ảnh mới tải sẵn bên dưới trong lúc rèm khép */}
              {[...new Set([at, shown])].map((i) => (
                <Photo key={i} name={fabrics[i].photo} alt={i === shown ? fabrics[i].roomAlt : ""} sizes="(min-width: 1024px) 28vw, 50vw" className={i === shown ? "z-[1]" : ""} />
              ))}
            </div>
          </figure>

          {/* Khi máy không có WebGL: hai dải vải phẳng thay cho rèm chuyển động */}
          {flat && ["left-0", "right-0"].map((side) => <span key={side} className={`absolute inset-y-0 ${side} w-[24%] bg-size-[14rem] shadow-xl`} style={{ backgroundImage: `url(${textureOf(f.id)})` }} />)}
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-linear-to-b from-[#f3bd6a] to-amber shadow-[0_4px_10px_rgb(38_26_64/0.35)]" />
        </div>

        {/* Bệ cửa sổ: mẫu vải dựng thành hàng, thông tin hai bên */}
        <div className="gutter relative z-10 grid gap-x-6 border-t xl:gap-x-10-[10px] border-white bg-linen pt-4 pb-9 shadow-[0_-14px_28px_-10px_rgb(38_26_64/0.4)] wide:h-44 wide:grid-cols-[1fr_auto_1fr] wide:items-center wide:py-0">
          <div role="group" aria-label="Chọn mẫu vải" className="-mt-20 flex justify-center pb-5 wide:order-2 wide:-mt-28 wide:self-end wide:pb-12">
            {fabrics.map((x, i) => (
              <button
                key={x.id} type="button" aria-pressed={i === at} aria-label={x.name} title={x.name} onClick={() => pick(i)}
                className={`relative -mx-[3px] h-20 w-[min(3.2rem,13vw)] origin-bottom overflow-clip rounded-lg bg-linen ring-[3px] shadow-[0_10px_18px_-6px_rgb(38_26_64/0.6)] transition duration-500 ease-out-soft [transform:rotate(var(--turn))_translateY(calc(var(--lift)+var(--arc)))] wide:h-24 wide:w-[4.25rem] wide:rounded-xl xl:h-[8.5rem] xl:w-24 ${i === at ? "z-10 ring-amber [--lift:-0.9rem]" : "ring-white [--lift:0rem] hover:z-10 hover:[--lift:-0.6rem]"}`}
                style={{ "--turn": `${(i - mid) * 3.2}deg`, "--arc": `${(i - mid) * (i - mid) * 0.13}rem` } as React.CSSProperties}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- ảnh 200px đã nén sẵn */}
                <img src={swatchOf(x.id)} alt="" width={200} height={200} loading="lazy" decoding="async" className="size-full object-cover" />
              </button>
            ))}
          </div>
          <div aria-live="polite" className="wide:order-1">
            <h3 className="script text-head text-plum wide:max-xl:text-2xl">{f.name}</h3>
            <p className="mt-1 max-w-[36ch]">{f.text}</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 wide:order-3 wide:mt-0 wide:justify-end wide:pr-7 xl:pr-0">
            <button type="button" onClick={toggle} className="link whitespace-nowrap">{shut ? "Mở rèm" : "Khép rèm"}</button>
            <a href="#dat-lich" onClick={() => choose({ fabric: f.id })} className="btn px-6! whitespace-nowrap">Hẹn đo với mẫu này</a>
          </div>
        </div>
      </div>
    </section>
  );
}
