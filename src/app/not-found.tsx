import Link from "next/link";

export default function NotFound() {
  return (
    <section className="gutter grid min-h-[70svh] content-center justify-items-start gap-6 py-20">
      <h1 className="script text-hero text-plum">Trang này chưa treo rèm</h1>
      <p className="text-lead text-soft">Đường dẫn có thể đã đổi.</p>
      <Link href="/" className="btn">Về trang chủ</Link>
    </section>
  );
}
