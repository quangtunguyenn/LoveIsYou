import { PinIcon } from "@/components/icons";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/data/site";

export function Store() {
  return (
    <section id="cua-hang" className="gutter grid gap-10 room wide:grid-cols-[1fr_1.4fr] wide:gap-[5vw]">
      <div className="flex flex-col">
        <h2 data-split className="script text-title text-plum">Ghé cửa hàng, sờ vải thật</h2>
        <p data-rise className="mt-5 max-w-[40ch] text-lead text-soft">Màu trên màn hình luôn lệch một chút. Mang theo ảnh phòng, mẫu sơn hoặc gối sofa để so tận tay.</p>
        <address className="mt-7 flex items-start gap-3 text-lead font-bold not-italic">
          <PinIcon className="mt-0.5 size-7 shrink-0 text-wine" />
          {site.address}
        </address>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href={site.maps} target="_blank" rel="noreferrer" className="btn">Chỉ đường</a>
          <a href={`tel:${site.phone}`} className="link">Gọi {site.phoneDisplay}</a>
        </div>
        <div data-draw className="relative mt-10 hidden min-h-56 flex-1 overflow-clip rounded-[1.75rem] wide:block">
          <Photo name="detail/chong-vai" alt="Chồng mẫu vải lanh nhiều màu" sizes="40vw" />
        </div>
      </div>
      <iframe src={site.mapsEmbed} title={`Bản đồ tới ${site.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full rounded-[1.75rem] border-0 bg-linen wide:h-full wide:min-h-[38rem]" />
    </section>
  );
}
