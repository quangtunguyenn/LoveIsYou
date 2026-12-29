import { site } from "@/data/site";

/** Logo gốc của cửa hàng (dựng từ file ảnh khách gửi). `light` dùng trên nền tím. */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- ảnh nhỏ có nền trong suốt, không cần tối ưu thêm
  return <img src={light ? "/logo-light.avif" : "/logo.avif"} alt={site.name} width={461} height={480} loading={light ? "lazy" : undefined} decoding="async" className={`w-auto ${className}`} />;
}
