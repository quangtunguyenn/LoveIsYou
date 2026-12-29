"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RailBead } from "@/components/layout/RailBead";
import { ChevronIcon } from "@/components/icons";
import { lockScroll } from "@/components/providers/SmoothScroll";
import { Logo } from "@/components/ui/Logo";
import { types } from "@/data/content";
import { site } from "@/data/site";

const links = [
  { href: "/#mau-vai", label: "Mẫu vải" },
  { href: "/#cong-trinh", label: "Công trình" },
  { href: "/#ve-chung-toi", label: "Về chúng tôi" },
  { href: "/#quy-trinh", label: "Cách làm việc" },
  { href: "/#cua-hang", label: "Cửa hàng" },
];

/** Header đóng vai hộp rèm: tấm rèm ở hero treo xuống từ thanh vàng bên dưới. */
export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 h-(--head) bg-cream">
      <div className="gutter relative z-10 flex h-full items-center justify-between gap-6 bg-cream">
        <Link href="/" onClick={close} aria-label={`${site.name}, về trang chủ`}>
          <Logo className="h-14 wide:h-[4.25rem]" />
        </Link>

        <nav aria-label="Trang" className="hidden items-center gap-5 font-semibold whitespace-nowrap wide:flex xl:gap-8">
          <div className="group relative">
            <Link href="/#loai-rem" className="flex h-(--head) items-center gap-1.5 hover:text-wine">
              Loại rèm <ChevronIcon className="size-4 transition-transform duration-300 group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute top-full -left-6 w-72 origin-top scale-y-90 rounded-b-2xl bg-cream py-3 opacity-0 shadow-[0_24px_40px_-16px_rgb(38_26_64/0.35)] transition duration-300 ease-out-soft group-focus-within:visible group-focus-within:scale-y-100 group-focus-within:opacity-100 group-hover:visible group-hover:scale-y-100 group-hover:opacity-100">
              {types.map((t) => (
                <Link key={t.slug} href={`/rem/${t.slug}`} className="block px-6 py-2.5 transition-[padding,color] duration-300 hover:pl-8 hover:text-wine">
                  {t.name}
                </Link>
              ))}
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-wine">{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 wide:gap-5">
          <a href={`tel:${site.phone}`} className="hidden font-bold whitespace-nowrap hover:text-wine xl:block">{site.phoneDisplay}</a>
          <Link href="/#dat-lich" onClick={close} className="btn min-h-11! px-5! py-2! text-[0.9375rem] whitespace-nowrap">Đặt lịch đo</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Đóng menu" : "Mở menu"} className="relative -mr-2 grid size-11 place-items-center wide:hidden">
            <span className={`absolute h-0.5 w-6 bg-plum transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-0.5 w-6 bg-plum transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-amber" />
      <RailBead />

      {/* Menu điện thoại thả xuống như một tấm rèm cuốn */}
      <div id="menu" inert={!open} className={`absolute inset-x-0 top-0 h-svh overflow-y-auto bg-cream pt-(--head) transition-[clip-path] duration-500 ease-out-soft wide:hidden ${open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"}`}>
        <div className="gutter flex min-h-full flex-col justify-between gap-8 py-8">
          <nav aria-label="Menu">
            {types.map((t) => (
              <Link key={t.slug} href={`/rem/${t.slug}`} onClick={close} className="script block py-1.5 text-[1.75rem] text-plum">{t.name}</Link>
            ))}
            <div className="mt-6 grid grid-cols-2 gap-x-4 border-t border-plum/20 pt-4 font-semibold">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={close} className="py-2.5">{l.label}</Link>
              ))}
            </div>
          </nav>
          <p>
            <a href={`tel:${site.phone}`} className="text-xl font-bold text-wine">{site.phoneDisplay}</a>
            <br />
            {site.address}
          </p>
        </div>
      </div>
    </header>
  );
}
