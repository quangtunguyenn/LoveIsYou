# Rèm thiết kế Love is You

Website demo cho cửa hàng rèm Love is You (5 Phùng Khắc Khoan, Hai Bà Trưng, Hà Nội). Next.js 16, Tailwind 4, GSAP ScrollTrigger, Lenis. Chỉ có frontend, chưa có backend.

```bash
npm install
npm run dev      # http://localhost:3119
npm run build && npm start
npm run images   # dựng lại ảnh từ photos-data/ (xem scripts/build-images.mjs)
```

## Sửa ở đâu

| Cần đổi | File |
| --- | --- |
| Số điện thoại, địa chỉ, link mạng xã hội | `src/data/site.ts` |
| Loại rèm, chất liệu, ứng dụng, mẫu vải, công trình, lời tư vấn | `src/data/content.ts` |
| Ảnh mẫu vải cho phòng thử rèm | `textures` trong `scripts/build-images.mjs`, rồi thêm vào `fabrics` |
| Màu, cỡ chữ, nút, ô nhập | `src/app/globals.css` |
| Tên miền | biến môi trường `NEXT_PUBLIC_SITE_URL` |

## Mạch trang chủ

1. Hero: rèm vén ra, lời hứa, nút đặt lịch, địa chỉ và số người theo dõi.
2. Danh mục sáu loại rèm; ảnh mở ra theo đúng cách từng loại rèm chạy.
3. Một ngày ở nhà: sáng voan thêu, trưa mái che, chiều cầu vồng, tối rèm tự động.
4. Rèm vintage: thử bảy mẫu vải lên cửa. Mẫu đã chọn đi theo khách xuống form (`src/lib/chosen.ts`).
5. Phòng trưng bày công trình (kéo, vuốt hoặc bấm), về chúng tôi và lý do chọn Love is You, tư vấn cho nhà mới hoặc thay rèm cũ, bốn bước làm việc, form đặt lịch, cửa hàng và bản đồ.
6. Rèm nhung khép lại cùng số điện thoại.

## Ảnh

Ảnh trong `public/images` và `public/textures` đã nén sẵn thành AVIF, mỗi ảnh có từ 3 đến 6 cỡ, trình duyệt tự chọn cỡ vừa màn hình. Ảnh gốc của khách (`photos-data/`, `favicon-love-is-you/`) không đưa lên repo; cần thư mục này mới chạy được `npm run images`.

## Hiệu ứng

- `src/lib/curtain.ts`: tấm rèm WebGL dùng ở hero, rèm tự động, phòng thử rèm và cuối trang. Chỉ vẽ khi còn trong màn hình. Máy không có card đồ hoạ thì tự dùng rèm CSS, vẫn đóng mở được.
- `src/components/providers/Motion.tsx`: hiệu ứng cuộn chung (`data-split`, `data-rise`, `data-draw`, `data-fill`, `data-veil`).
- Phần giữ màn hình (hero, rèm mái che, màn khép rèm cuối) chỉ kéo dài khi cuộn xuống, cuộn lên không phải tua lại (`src/lib/one-way.ts`).
- Điện thoại và máy tính bảng dọc: nội dung hiện ngay, không giữ cuộn.
- Hiệu ứng luôn chạy, không theo `prefers-reduced-motion` (yêu cầu của dự án).

## Cần cửa hàng xác nhận

- Phần chất liệu và ứng dụng soạn theo đặc tính chung của từng loại rèm.
- Rèm cầu vồng và rèm mái che đang dùng ảnh dựng minh hoạ (ảnh gốc: Pexels 7101234, 3404375) vì bộ ảnh gửi sang chưa có hai loại này.
- Lời khuyên trong phần "Nhà bạn đang ở đoạn nào?" và câu về cách tính giá ("tuỳ cỡ cửa, loại vải và kiểu đóng mở").
- Tên bảy mẫu vải do người thiết kế đặt theo hoạ tiết, cửa hàng thay bằng mã vải thật nếu có.
- Số 73K người theo dõi lấy từ hồ sơ, cập nhật trong `src/data/site.ts`.
- Bảng giá, giờ mở cửa chưa có nên chưa đưa lên.

## Trước khi chạy thật

- Đặt `NEXT_PUBLIC_SITE_URL` theo tên miền chính thức (dùng cho SEO, sitemap, ảnh chia sẻ).
- Nối nút gửi của form và viết trang điều khoản: hiện cả hai chỉ để trình bày.
- Thay ảnh minh hoạ rèm cầu vồng, rèm mái che bằng ảnh công trình của cửa hàng.

## Thêm backend

Nút gửi và nút điều khoản trong `src/components/sections/Booking.tsx` đang chỉ để trình bày. Khi có backend: đổi nút gửi thành `type="submit"`, xử lý trong `onSubmit`, thêm `src/app/api/dat-lich/route.ts`.
