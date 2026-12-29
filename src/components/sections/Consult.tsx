"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { needs } from "@/data/content";
import { site } from "@/data/site";
import { choose } from "@/lib/chosen";

/** Tư vấn cho hai nhóm khách trong hồ sơ: nhà mới đang hoàn thiện và nhà đang ở muốn thay rèm. */
export function Consult() {
  const [at, setAt] = useState(0);
  const [moved, setMoved] = useState(false);
  const pick = (i: number) => {
    if (i === at) return;
    setMoved(true);
    setAt(i);
  };

  return (
    <section id="tu-van" className="grid gap-10 room room-join wide:grid-cols-[1fr_1fr] wide:items-center wide:gap-[6vw]">
      <div data-draw className="relative mr-5 aspect-[4/5] max-h-[84svh] overflow-clip rounded-r-[1.75rem] bg-linen wide:mr-0 wide:h-[84svh] wide:w-full wide:aspect-auto">
        <Photo key={`duoi-${at}`} name={needs[moved ? 1 - at : at].photo} alt="" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div key={at} className={`absolute inset-0 ${moved ? "part" : ""}`}>
          <Photo name={needs[at].photo} alt={needs[at].alt} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>

      <div className="px-5 sm:px-[5vw] wide:pr-[clamp(1.25rem,5vw,6rem)] wide:pl-0">
        <h2 data-split className="script text-title text-plum">Nhà bạn đang ở đoạn nào?</h2>
        <div className="mt-7">
          {needs.map((n, i) => {
            const on = i === at;
            return (
              <div key={n.id} className="border-t border-plum/25 last:border-b">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`tu-van-${n.id}`} onClick={() => pick(i)} className={`flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-xl font-bold transition-colors duration-300 wide:text-2xl ${on ? "text-wine" : "text-plum hover:text-wine"}`}>
                    {n.title}
                    <span aria-hidden="true" className="relative size-5 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-current">
                      <span className={`absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform duration-500 ${on ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div id={`tu-van-${n.id}`} inert={!on} className={`grid transition-[grid-template-rows] duration-700 ease-out-soft ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <ul className="grid gap-3 pb-5">
                      {n.tips.map((t) => (
                        <li key={t} className="flex gap-3 pr-9 wide:pr-0">
                          <span aria-hidden="true" className="mt-[0.7rem] h-[3px] w-5 shrink-0 rounded-full bg-amber" />
                          {t}
                        </li>
                      ))}
                    </ul>
                    <a href="#dat-lich" onClick={() => choose({ need: n.id })} className="btn mb-7">{n.action}</a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-7 max-w-[50ch] text-soft">
          Giá tuỳ cỡ cửa, loại vải và kiểu đóng mở. Gửi ảnh khung cửa <a href={site.zalo} target="_blank" rel="noreferrer" className="link text-ink">qua Zalo</a> để hỏi giá trước khi hẹn đo.
        </p>
      </div>
    </section>
  );
}
