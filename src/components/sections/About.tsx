import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/data/site";

// Chỉ nêu điều có trong hồ sơ cửa hàng; không thêm số năm, số công trình hay cam kết bảo hành khi chưa được xác nhận
const reasons = [
  { lead: "Rèm thiết kế", text: "Mỗi tấm may theo số đo của đúng khung cửa đó, chọn vải theo hướng nắng và màu nhà bạn.", link: { href: "/#quy-trinh", label: "Cách làm việc" } },
  { lead: "Sáu dòng rèm", text: "Cầu vồng, tự động, mái che, voan thêu, vintage, vải hai lớp. Cả nhà đặt chung một chỗ.", link: { href: "/#loai-rem", label: "Xem sáu dòng" } },
  { lead: "Số 5 Phùng Khắc Khoan", text: "Cửa hàng ở quận Hai Bà Trưng. Bạn ghé sờ vải, so màu tận tay rồi mới quyết.", link: { href: site.maps, label: "Chỉ đường" } },
  { lead: `${site.followers} người theo dõi`, text: "Trang Facebook đăng bài đều, bạn xem được mẫu mới và hỏi thẳng cửa hàng.", link: { href: site.facebook, label: "Xem Facebook" } },
];

/** Về chúng tôi: lời giới thiệu sáng dần theo cuộn, rồi bốn lý do đứng hai bên ô cửa như hai cánh rèm. */
export function About() {
  const reason = (r: (typeof reasons)[number]) => {
    const out = r.link.href.startsWith("http");
    return (
      <div key={r.lead}>
        <h3 className="script text-head text-wine">{r.lead}</h3>
        <p className="mt-2 max-w-[34ch]">{r.text}</p>
        <Link href={r.link.href} {...(out && { target: "_blank", rel: "noreferrer" })} className="link mt-3 inline-block">{r.link.label}</Link>
      </div>
    );
  };
  return (
    <section id="ve-chung-toi" className="gutter room room-join">
      <p data-fill className="max-w-[30em] text-[clamp(1.45rem,1rem+1.9vw,2.7rem)] leading-[1.42] font-semibold text-plum">
        {site.short} là cửa hàng rèm thiết kế ở Hà Nội. Chúng tôi tin rằng một tấm rèm hợp cửa, hợp nắng, hợp người ở thì căn nhà nào cũng có cớ để về sớm hơn một chút.
      </p>
      <h2 data-split className="script mt-14 text-title text-plum wide:mt-20 wide:text-center">Vì sao chọn {site.short}?</h2>
      <div className="mt-9 grid gap-x-[5vw] gap-y-10 wide:mt-14 wide:grid-cols-[1fr_minmax(0,27rem)_1fr] wide:items-center">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[24rem] wide:order-2 wide:max-w-none">
          <div data-draw className="absolute inset-0 overflow-clip rounded-t-full rounded-b-2xl bg-linen">
            <Photo name="detail/cham-vai" alt="Bàn tay nâng mép vải lanh dệt mộc" sizes="(min-width: 1024px) 30vw, 90vw" />
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-3xl border-2 border-amber wide:-inset-4" />
        </div>
        <div data-rise="children" className="grid gap-9 sm:max-wide:grid-cols-2 wide:order-1 wide:h-full wide:grid-rows-2 wide:gap-0 wide:pt-[22%]">{reasons.slice(0, 2).map(reason)}</div>
        <div data-rise="children" className="grid gap-9 sm:max-wide:grid-cols-2 wide:order-3 wide:h-full wide:grid-rows-2 wide:gap-0 wide:pt-[22%]">{reasons.slice(2).map(reason)}</div>
      </div>
    </section>
  );
}
