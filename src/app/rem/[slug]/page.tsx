import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Motion } from "@/components/providers/Motion";
import { Booking } from "@/components/sections/Booking";
import { Motor } from "@/components/sections/Motor";
import { Skylight } from "@/components/sections/Skylight";
import { Zebra } from "@/components/sections/Zebra";
import { Photo, ratioOf } from "@/components/ui/Photo";
import { typeBySlug, types } from "@/data/content";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => types.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const type = typeBySlug((await params).slug);
  if (!type) return {};
  return { title: type.name, description: `${type.line}. ${type.intro}`, alternates: { canonical: `/rem/${type.slug}` } };
}

function Facts({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div>
      <h2 data-split className="script text-title text-plum">{title}</h2>
      <dl className="mt-6">
        {rows.map(([name, text]) => (
          <div key={name} className="grid gap-x-6 border-t border-plum/20 py-5 sm:grid-cols-[11rem_1fr]">
            <dt className="font-bold">{name}</dt>
            <dd className="text-soft">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default async function TypePage({ params }: Props) {
  const type = typeBySlug((await params).slug);
  if (!type) notFound();

  // Ba loại này có cảnh riêng nền khác màu ngay dưới phần giới thiệu
  const hasScene = ["rem-cau-vong", "rem-tu-dong", "rem-mai-che"].includes(type.slug);

  return (
    <>
      <section className={`gutter grid items-center gap-9 room pt-6 wide:grid-cols-[1fr_1.1fr] wide:gap-[5vw] wide:pt-10 ${hasScene ? "" : "room-join"}`}>
        <figure className="wide:order-2">
          <div className="relative aspect-[4/5] max-h-[78svh] w-full overflow-clip rounded-[1.75rem] bg-linen">
            <Photo name={type.photo} alt={type.alt} sizes="(min-width: 1024px) 50vw, 100vw" priority />
          </div>
          {type.illustrative && <figcaption className="mt-3 text-sm text-soft">Ảnh dựng minh hoạ</figcaption>}
        </figure>
        <div>
          <nav aria-label="Đường dẫn" className="text-[0.9375rem] text-soft">
            <Link href="/" className="hover:text-wine">Trang chủ</Link> / <Link href="/#loai-rem" className="hover:text-wine">Loại rèm</Link>
          </nav>
          <h1 className="script mt-3 text-hero leading-[1.12] text-plum">{type.name}</h1>
          <p className="mt-4 text-head leading-snug font-bold text-wine">{type.line}</p>
          <p className="mt-5 max-w-[48ch] text-lead text-soft">{type.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#dat-lich" className="btn">Hẹn đo và báo giá</a>
            <a href={site.zalo} target="_blank" rel="noreferrer" className="link">Hỏi giá qua Zalo</a>
          </div>
        </div>
      </section>

      {type.slug === "rem-cau-vong" && <Zebra detail />}
      {type.slug === "rem-tu-dong" && <Motor detail />}
      {type.slug === "rem-mai-che" && <Skylight detail />}

      <section className={`gutter grid gap-x-[6vw] gap-y-14 room wide:grid-cols-2 ${type.gallery.length ? "room-join" : ""}`}>
        <Facts title="Chất liệu" rows={type.materials.map((m) => [m.name, m.text])} />
        <Facts title="Hợp với chỗ nào" rows={type.uses.map((u) => [u.room, u.text])} />
      </section>

      {type.gallery.length > 0 && (
        <section className="gutter room">
          <h2 data-split className="script text-title text-plum">Ngắm kỹ hơn</h2>
          <div className="mt-8 columns-2 gap-3 wide:columns-3 wide:gap-5">
            {type.gallery.map((g) => (
              <div key={g.photo} data-draw className="relative mb-3 break-inside-avoid overflow-clip rounded-2xl wide:mb-5" style={{ aspectRatio: ratioOf(g.photo) }}>
                <Photo name={g.photo} alt={g.alt} sizes="(min-width: 1024px) 32vw, 50vw" />
              </div>
            ))}
          </div>
        </section>
      )}

      <Booking picked={[type.slug]} />

      <section className="gutter room">
        <h2 data-split className="script text-title text-plum">Xem thêm loại khác</h2>
        <ul data-rise="children" className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-5 wide:gap-x-5">
          {types.filter((t) => t !== type).map((t) => (
            <li key={t.slug} className="max-md:last:col-span-2">
              <Link href={`/rem/${t.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-clip in-[li:last-child]:max-md:aspect-[4/3] rounded-2xl bg-linen">
                  <Photo name={t.photo} alt={t.alt} sizes="(min-width: 768px) 18vw, 50vw" className="transition-transform duration-1000 ease-out-soft group-hover:scale-105" />
                </div>
                <h3 className="script mt-3 text-[1.4rem] text-plum group-hover:text-wine">{t.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Motion />
    </>
  );
}
