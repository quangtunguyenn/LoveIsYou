"use client";

import { useState } from "react";
import { districts, needs, swatchOf, types } from "@/data/content";
import { site } from "@/data/site";
import { choose, useChosen } from "@/lib/chosen";

const clamp = (v: string, fallback: number) => Math.min(800, Math.max(40, Number(v) || fallback));

const chip = (on: boolean) => `min-h-11 rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors ${on ? "border-plum bg-plum text-cream" : "border-plum/35 bg-white hover:border-plum"}`;

/** Bản vẽ nhỏ của ô cửa, đổi tỉ lệ theo số khách nhập. */
function WindowSketch({ w, h, fabric }: { w: number; h: number; fabric?: string }) {
  const k = 150 / Math.max(w, h);
  const [W, H] = [w * k, h * k];
  const [x, y] = [100 - W / 2, 102 - H / 2];
  const drape = `h${W * 0.42}q${-W * 0.05} ${H * 0.5} ${-W * 0.3} ${H * 0.62}l${W * 0.04} ${H * 0.4}h${-W * 0.16 - 5}Z`;
  const fill = fabric ? "url(#vai)" : "var(--color-wine)";
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="size-40 shrink-0 text-plum sm:size-48">
      {fabric && <defs><pattern id="vai" width={52} height={52} patternUnits="userSpaceOnUse"><image href={fabric} width={52} height={52} /></pattern></defs>}
      <rect x={x} y={y} width={W} height={H} fill="#fff" stroke="currentColor" strokeWidth={2} />
      <path d={`M100 ${y}v${H}M${x} ${y + H * 0.3}h${W}`} stroke="currentColor" strokeWidth={1.2} opacity={0.5} />
      <path d={`M${x - 5} ${y}${drape}`} fill={fill} stroke="currentColor" strokeWidth={fabric ? 0.8 : 0} />
      <path d={`M${x - 5} ${y}${drape}`} fill={fill} stroke="currentColor" strokeWidth={fabric ? 0.8 : 0} transform="matrix(-1 0 0 1 200 0)" />
      <path d={`M${x - 11} ${y - 2}h${W + 22}`} stroke="var(--color-amber)" strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
}

/**
 * Form demo: nút gửi và nút điều khoản chỉ để trình bày, bấm vào không làm gì (yêu cầu của dự án).
 * Khi có backend, đổi nút gửi thành type="submit" và xử lý trong onSubmit.
 */
export function Booking({ picked: initial = [] }: { picked?: string[] }) {
  const [picked, setPicked] = useState(initial);
  const { fabric, need } = useChosen();
  const [size, setSize] = useState({ w: "", h: "" });
  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));

  return (
    <section id="dat-lich" className="bg-plum room text-cream">
      <div className="gutter grid gap-12 wide:grid-cols-[1fr_1.35fr] wide:gap-[6vw]">
        <div className="wide:sticky wide:top-[calc(var(--head)+3rem)] wide:self-start">
          <h2 data-split className="script text-title">Hẹn người tới đo cửa nhà bạn</h2>
          <p data-rise className="mt-5 max-w-[38ch] text-lead">Để lại số điện thoại, cửa hàng gọi lại chốt giờ. Muốn nhanh hơn thì gọi hoặc nhắn Zalo.</p>
          <a href={`tel:${site.phone}`} className="script mt-6 inline-block text-head text-amber">{site.phoneDisplay}</a>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="grid min-w-0 gap-6 rounded-[1.75rem] bg-cream p-5 text-ink sm:grid-cols-2 sm:p-9">
          <label className="min-w-0 font-bold">
            Tên của bạn
            <input name="name" autoComplete="name" className="field font-normal" />
          </label>
          <label className="min-w-0 font-bold">
            Số điện thoại hoặc Zalo
            <input name="phone" type="tel" autoComplete="tel" className="field font-normal" />
          </label>
          <label className="min-w-0 font-bold">
            Khu vực
            <select name="district" defaultValue="" className="field font-normal">
              <option value="" disabled>Chọn quận</option>
              {districts.map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <label className="min-w-0 font-bold">
            Ngày muốn đo
            <input name="date" type="date" className="field font-normal" />
          </label>

          <fieldset className="min-w-0 sm:col-span-2">
            <legend className="font-bold">Nhà của bạn</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {needs.map((n) => (
                <button key={n.id} type="button" aria-pressed={need === n.id} onClick={() => choose({ need: need === n.id ? undefined : n.id })} className={chip(need === n.id)}>{n.short}</button>
              ))}
            </div>
          </fieldset>

          <fieldset className="min-w-0 sm:col-span-2">
            <legend className="font-bold">Loại rèm quan tâm</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {types.map((t) => {
                const on = picked.includes(t.slug);
                return (
                  <button key={t.slug} type="button" aria-pressed={on} onClick={() => toggle(t.slug)} className={chip(on)}>
                    {t.name}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {fabric && (
            <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-plum/25 bg-white p-2.5 sm:col-span-2">
              <span aria-hidden="true" className="size-14 shrink-0 rounded-xl bg-cover" style={{ backgroundImage: `url(${swatchOf(fabric.id)})` }} />
              <span className="min-w-0 grow">Mẫu vải bạn thích<br /><b>{fabric.name}</b></span>
              <button type="button" onClick={() => choose({ fabric: undefined })} className="min-h-11 shrink-0 px-3 font-semibold text-wine underline underline-offset-4">Bỏ chọn</button>
            </div>
          )}

          <div role="group" aria-labelledby="co-cua" className="flex min-w-0 flex-col items-center gap-x-8 gap-y-2 rounded-2xl bg-linen p-4 sm:col-span-2 sm:flex-row sm:p-5">
            <WindowSketch w={clamp(size.w, 220)} h={clamp(size.h, 260)} fabric={fabric && swatchOf(fabric.id)} />
            <div className="w-full min-w-0">
              <p id="co-cua" className="font-bold">Cỡ cửa, ước chừng thôi</p>
              <div className="mt-2 grid grid-cols-2 gap-4">
                {([["w", "Ngang (cm)", "220"], ["h", "Cao (cm)", "260"]] as const).map(([key, label, hint]) => (
                  <label key={key} className="min-w-0">
                    {label}
                    <input name={key} inputMode="numeric" placeholder={hint} value={size[key]} onChange={(e) => setSize({ ...size, [key]: e.target.value.replace(/\D/g, "").slice(0, 3) })} className="field" />
                  </label>
                ))}
              </div>
            </div>
          </div>

          <label className="min-w-0 font-bold sm:col-span-2">
            Lời nhắn
            <textarea name="note" rows={3} placeholder="Bao nhiêu cửa, hướng nắng, tông màu đang dùng…" className="field resize-y font-normal" />
          </label>

          <div className="sm:col-span-2">
            <label className="flex items-start gap-3.5">
              <input type="checkbox" name="agree" className="tick" />
              Tôi đồng ý để cửa hàng liên hệ theo thông tin trên
            </label>
            <button type="button" className="mt-1 ml-[2.475rem] min-h-11 text-left font-semibold text-wine underline underline-offset-4">Điều khoản và chính sách riêng tư</button>
            <button type="button" className="btn mt-4 w-full text-lg">Gửi yêu cầu đặt lịch</button>
          </div>
        </form>
      </div>
    </section>
  );
}
