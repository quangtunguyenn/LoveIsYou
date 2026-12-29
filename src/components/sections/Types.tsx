import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Photo } from "@/components/ui/Photo";
import { typeBySlug } from "@/data/content";

/** Ba cột so le trên máy tính. `veil`: số mảnh vải che ảnh, mở ra theo đúng cách loại rèm đó chạy (xem Motion.tsx). */
const columns = [
  [{ slug: "rem-cau-vong", shape: "wide:aspect-[4/5]", veil: 9 }, { slug: "rem-voan-theu", shape: "wide:aspect-square", veil: 1 }],
  [{ slug: "rem-tu-dong", shape: "wide:aspect-[4/3]", veil: 2 }, { slug: "rem-vintage", shape: "wide:aspect-[4/5]", veil: 2 }],
  [{ slug: "rem-hai-lop", shape: "wide:aspect-[4/5]", veil: 3 }, { slug: "rem-mai-che", shape: "wide:aspect-[4/3]", veil: 1 }],
];

/** Danh mục sáu loại rèm. */
export function Types() {
  return (
    <section id="loai-rem" className="gutter grid grid-cols-2 gap-x-4 gap-y-9 room room-join wide:grid-cols-3 wide:gap-x-[3.2vw] wide:gap-y-0">
      <div className="col-span-2 mb-1 flex flex-col gap-5 wide:col-start-2 wide:row-start-1 wide:mb-16 wide:gap-6">
        <h2 data-split className="script text-title text-plum">Cửa nhà bạn hợp loại rèm nào?</h2>
        <p data-rise className="max-w-[46ch] text-lead text-soft">Chọn theo việc bạn cần: chỉnh nắng, đóng mở cho nhanh, che mái kính, hay chỉ vì thích một tấm vải đẹp.</p>
      </div>
      {columns.map((column, c) => (
        <div key={column[0].slug} className={`contents wide:flex wide:flex-col wide:gap-14 ${c ? "wide:row-start-2" : "wide:row-span-2 wide:row-start-1"}`}>
          {column.map(({ slug, shape, veil }, r) => {
            // Ảnh cuối cột trái cao thêm cho vừa hàng, để ba cột kết thúc ngang nhau
            const fill = !c && r === 1;
            const t = typeBySlug(slug)!;
            return (
              <Link key={slug} href={`/rem/${slug}`} className={`group block ${fill ? "wide:flex wide:grow wide:flex-col" : ""}`}>
                <div className={`relative pt-1 ${fill ? "wide:flex wide:grow wide:flex-col" : ""}`}>
                  {/* Cây treo rèm */}
                  <span aria-hidden="true" className="absolute -inset-x-1.5 top-0 z-10 h-1.5 rounded-full bg-amber transition-[inset] duration-700 ease-out-soft group-hover:-inset-x-3.5" />
                  <div className={`relative aspect-[4/5] overflow-clip rounded-b-2xl bg-linen wide:rounded-b-[1.75rem] ${shape} ${fill ? "wide:grow" : ""}`}>
                    <Photo name={t.photo} alt={t.alt} sizes="(min-width: 1024px) 30vw, 50vw" className="transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.06]" />
                    <span aria-hidden="true" data-veil={slug} className={`veil ${slug}`}>{Array.from({ length: veil }, (_, i) => <i key={i} />)}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 wide:mt-5">
                  <div>
                    <h3 className="script text-[1.4rem] text-plum transition-colors duration-300 group-hover:text-wine wide:text-head">{t.name}</h3>
                    <p className="mt-0.5 pr-0! text-[0.9375rem] leading-snug text-soft wide:text-base">{t.line}</p>
                  </div>
                  <span aria-hidden="true" className="mt-1 hidden size-11 shrink-0 place-items-center rounded-full border border-plum/30 text-plum transition duration-300 group-hover:border-wine group-hover:bg-wine group-hover:text-cream wide:grid">
                    <ArrowIcon className="size-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ))}
    </section>
  );
}
