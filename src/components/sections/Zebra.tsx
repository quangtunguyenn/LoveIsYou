"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { Photo } from "@/components/ui/Photo";
import { useMotion } from "@/lib/motion";

const describe = (v: number) => (v < 25 ? "Lấy sáng nhiều nhất" : v < 65 ? "Sáng dịu, bớt chói" : v < 92 ? "Gần kín, còn khe sáng" : "Kín đáo nhất");

/** Mô phỏng rèm cầu vồng: kéo thanh trượt để hai lớp sọc lệch nhau. */
export function Zebra({ detail = false }: { detail?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [value, setValue] = useState(8);
  const touched = useRef(false);

  // Tự kéo thử một lượt khi vừa cuộn tới, để khách hiểu là kéo được
  useMotion(({ gsap, ScrollTrigger }) => {
    const hand = { v: 8 };
    const show = gsap.timeline({ paused: true, onUpdate: () => { if (!touched.current) setValue(Math.round(hand.v)); } });
    show.to(hand, { v: 100, duration: 1.7, ease: "power2.inOut" }).to(hand, { v: 38, duration: 1.3, ease: "power2.inOut" }, "+=0.25");
    ScrollTrigger.create({ trigger: root.current, start: "top 45%", once: true, onEnter: () => show.play() });
  }, root);

  return (
    <section ref={root} id="cau-vong" style={{ "--shift": value / 100 } as CSSProperties} className="dusk relative grid items-center gap-10 room wide:grid-cols-[1.25fr_1fr] wide:gap-[6vw]">
      <div aria-hidden="true" className="slats absolute inset-0" />
      <div className="relative mr-5 aspect-[1900/2297] max-h-[86svh] overflow-clip rounded-r-[1.75rem] wide:mr-0 wide:w-full">
        {/* Khung trong giữ đúng tỉ lệ ảnh để rèm luôn khớp ô cửa, dù khung ngoài bị cắt */}
        <div className="absolute top-0 right-0 aspect-[1900/2297] w-full">
          <Photo name="scene/window" alt="Ô cửa sổ lớn cạnh sofa kem" sizes="(min-width: 1024px) 55vw, 100vw" />
          <div aria-hidden="true" className="zebra top-[6.6%] right-0 bottom-[23.2%] left-[36.4%]">
            <i /><i />
          </div>
          <div aria-hidden="true" className="absolute top-[76.5%] right-0 left-[36.2%] h-[1.1%] bg-[#cdbfac] shadow-[0_6px_14px_rgb(38_26_18/0.3)]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-plum-deep mix-blend-multiply" style={{ opacity: value * 0.0035 }} />
      </div>

      <div className="relative px-5 sm:px-[5vw] wide:pr-[clamp(1.25rem,5vw,6rem)] wide:pl-0">
        <h2 data-split className="script text-title text-plum">{detail ? "Rèm cầu vồng: kéo một chút, nắng đổi một chút" : "Chiều nắng xiên, kéo rèm cầu vồng một chút"}</h2>
        <p data-rise className="mt-5 max-w-[46ch] text-lead">Kiểu rèm của căn hộ Hàn Quốc: hai lớp sọc dày và sọc lưới xen kẽ. Sọc trùng nhau thì phòng sáng, sọc so le thì phòng kín. Bạn kéo thử thanh bên dưới, vệt nắng trên trang cũng đổi theo.</p>
        <div className="mt-9 mr-8 max-w-md wide:mr-0">
          <div className="flex flex-wrap justify-between gap-x-4 font-bold">
            <label htmlFor="zebra">Độ kín của rèm</label>
            <output htmlFor="zebra" className="text-wine">{describe(value)}</output>
          </div>
          <input
            id="zebra" type="range" min={0} max={100} value={value} aria-valuetext={describe(value)}
            onChange={(e) => { touched.current = true; setValue(Number(e.target.value)); }}
            className="slider mt-3 w-full" style={{ "--at": `${value}%` } as CSSProperties}
          />
        </div>
        {!detail && <p className="mt-8"><Link href="/rem/rem-cau-vong" className="link">Chất liệu và nơi nên dùng</Link></p>}
      </div>
    </section>
  );
}
