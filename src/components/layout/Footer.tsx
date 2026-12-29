import Link from "next/link";
import { ribbons } from "@/components/icons";
import { Logo } from "@/components/ui/Logo";
import { types } from "@/data/content";
import { site } from "@/data/site";

const channels = [["Facebook", site.facebook], ["Messenger", site.messenger], ["Zalo", site.zalo], ["Google Maps", site.maps]];

export function Footer() {
  return (
    <footer className="relative overflow-clip bg-plum-deep text-cream">
      <svg viewBox="0 40 230 360" fill="none" stroke="var(--color-wine)" strokeWidth={13} strokeLinecap="round" aria-hidden="true" className="absolute -right-40 -bottom-10 h-full opacity-45 wide:-right-6 wide:h-[115%] wide:opacity-70">
        {ribbons.map((d) => <path key={d} d={d} />)}
      </svg>
      <div className="gutter relative pt-(--room) pb-24 wide:pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 wide:gap-x-10 wide:grid-cols-[1.3fr_1fr_1fr_1.6fr]">
          <Logo light className="col-span-2 h-36 justify-self-start wide:col-span-1 wide:h-48" />
          <nav aria-label="Loại rèm">
            <h2 className="font-bold text-amber">Loại rèm</h2>
            <ul className="mt-3">
              {types.map((t) => (
                <li key={t.slug}><Link href={`/rem/${t.slug}`} className="inline-block py-1.5 hover:text-amber">{t.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Kênh liên hệ">
            <h2 className="font-bold text-amber">Nhắn cửa hàng</h2>
            <ul className="mt-3">
              {channels.map(([label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noreferrer" className="inline-block py-1.5 hover:text-amber">{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 wide:col-span-1">
            <h2 className="font-bold text-amber">Gọi đặt lịch đo</h2>
            <a href={`tel:${site.phone}`} className="script mt-2 block text-[clamp(2.2rem,3.4vw,3.5rem)] whitespace-nowrap hover:text-amber">{site.phoneDisplay}</a>
            <p className="mt-3 max-w-[26ch]">{site.address}</p>
          </div>
        </div>
        <p className="mt-16 text-sm text-cream/85 wide:mt-24">© 2026 {site.name}</p>
      </div>
    </footer>
  );
}
