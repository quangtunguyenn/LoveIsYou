import { FacebookIcon, MessengerIcon, PhoneIcon, ZaloIcon } from "@/components/icons";
import { site } from "@/data/site";

const items = [
  { label: `Gọi ${site.phoneDisplay}`, href: `tel:${site.phone}`, Icon: PhoneIcon },
  { label: "Nhắn Zalo", href: site.zalo, Icon: ZaloIcon },
  { label: "Nhắn Messenger", href: site.messenger, Icon: MessengerIcon },
  { label: "Trang Facebook", href: site.facebook, Icon: FacebookIcon },
];

/** Bốn icon nổi. Zalo giữ nguyên bản: không bọc nền, không viền, không bo tròn. */
export function FloatingContact() {
  return (
    <nav aria-label="Liên hệ nhanh" className="fixed right-2 bottom-3 z-40 flex flex-col wide:right-5 wide:bottom-5 wide:gap-1.5">
      {items.map(({ label, href, Icon }) => (
        <a key={label} href={href} aria-label={label} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="group relative grid size-11 place-items-center wide:size-12">
          <Icon className="size-9 drop-shadow-[0_3px_8px_rgb(38_26_64/0.28)] transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 wide:size-10" />
          <span className="pointer-events-none absolute right-full mr-2 hidden translate-x-2 rounded-full bg-plum px-4 py-2 text-sm font-semibold whitespace-nowrap text-cream opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 wide:block">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
