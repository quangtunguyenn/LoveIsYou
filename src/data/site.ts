/** Thông tin cửa hàng, lấy từ hồ sơ khách. Sửa ở đây là đổi toàn trang. */
export const site = {
  name: "Rèm thiết kế Love is You",
  short: "Love is You",
  slogan: "Về nhà thôi",
  description: "Rèm cầu vồng phong cách Hàn Quốc, rèm tự động, rèm mái che, voan thêu và rèm vintage. Tư vấn, thiết kế, đo đạc tại nhà ở Hà Nội.",
  phone: "0937887866",
  phoneDisplay: "093 788 7866",
  address: "Số 5 Phùng Khắc Khoan, Hai Bà Trưng, Hà Nội",
  street: "Số 5 Phùng Khắc Khoan",
  facebook: "https://www.facebook.com/remloveisyou",
  messenger: "https://m.me/remloveisyou",
  zalo: "https://zalo.me/0937887866",
  maps: "https://www.google.com/maps?cid=6755907975647910606",
  // Nhúng theo địa chỉ: nhúng theo mã cửa hàng sẽ hiện thẻ đánh giá của Google
  mapsEmbed: "https://www.google.com/maps?q=5+Ph%C3%B9ng+Kh%E1%BA%AFc+Khoan,+Hai+B%C3%A0+Tr%C6%B0ng,+H%C3%A0+N%E1%BB%99i&hl=vi&z=16&output=embed",
  followers: "73K",
} as const;

// Tên miền riêng nếu đã đặt, không thì lấy tên miền Vercel cấp cho dự án
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const host = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3119");
