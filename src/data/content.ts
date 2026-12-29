import type { PhotoName } from "@/components/ui/Photo";

/*
 * Phần chất liệu và ứng dụng soạn theo đặc tính chung của từng loại rèm,
 * cửa hàng cần duyệt lại trước khi chạy chính thức.
 */
export type CurtainType = {
  slug: string;
  name: string;
  photo: PhotoName;
  alt: string;
  /** Ảnh dựng minh hoạ, không phải công trình của cửa hàng. */
  illustrative?: boolean;
  line: string;
  intro: string;
  materials: { name: string; text: string }[];
  uses: { room: string; text: string }[];
  gallery: { photo: PhotoName; alt: string }[];
};

export const types: CurtainType[] = [
  {
    slug: "rem-cau-vong",
    name: "Rèm cầu vồng",
    photo: "types/cau-vong",
    alt: "Minh hoạ rèm cầu vồng sọc nâu và trắng bên sofa kem",
    illustrative: true,
    line: "Kiểu căn hộ Hàn Quốc, kéo nhẹ là đổi độ sáng",
    intro: "Kiểu rèm quen thuộc trong căn hộ Hàn Quốc. Mặt rèm gồm hai lớp vải sọc dày và sọc lưới xen kẽ. Trượt hai lớp lệch nhau, bạn chỉnh được độ sáng mà không phải cuốn rèm lên.",
    materials: [
      { name: "Sọc dày", text: "Vải polyester dệt khít, che nắng và che tầm nhìn." },
      { name: "Sọc lưới", text: "Sợi mảnh dệt thưa, lọc nắng gắt thành ánh sáng dịu." },
      { name: "Hộp và thanh đáy", text: "Hộp gọn phía trên, thanh đáy giữ mặt rèm luôn phẳng." },
    ],
    uses: [
      { room: "Phòng khách căn hộ", text: "Gọn sát cửa, không chiếm chỗ của sofa." },
      { room: "Phòng làm việc", text: "Bớt chói màn hình mà phòng vẫn sáng." },
      { room: "Bếp và phòng ăn", text: "Mặt vải phẳng, ít bám bụi hơn rèm xếp ly." },
    ],
    gallery: [],
  },
  {
    slug: "rem-tu-dong",
    name: "Rèm tự động",
    photo: "types/tu-dong",
    alt: "Rèm vải cao sát trần trong phòng ăn tông tối",
    line: "Đóng mở bằng một nút bấm",
    intro: "Động cơ kéo rèm chạy trên ray, điều khiển bằng nút bấm. Hợp với cửa kính lớn, rèm cao sát trần hoặc khung cửa nằm sau sofa, nơi kéo tay vừa nặng vừa với.",
    materials: [
      { name: "Ray và động cơ", text: "Ray âm hoặc nổi trần, chạy một bên hoặc mở đôi." },
      { name: "Vải rèm", text: "Dùng được với rèm vải, voan hoặc bộ hai lớp." },
      { name: "Điều khiển", text: "Nút bấm mở, dừng, đóng. Dừng được ở vị trí bất kỳ." },
    ],
    uses: [
      { room: "Phòng khách trần cao", text: "Khổ rèm lớn vẫn chạy đều, không phải với tay." },
      { room: "Phòng ngủ", text: "Đóng mở rèm mà không cần rời giường." },
      { room: "Phòng ăn, phòng chiếu phim", text: "Hạ sáng cả phòng cùng lúc." },
    ],
    gallery: [
      { photo: "works/bep-toi", alt: "Rèm hai lớp cao sát trần trong phòng ăn liền bếp" },
      { photo: "works/cao-tran", alt: "Rèm vải nâu và voan trên ray trần" },
      { photo: "works/kin-tuong", alt: "Rèm nâu kín tường dưới ánh đèn trần" },
      { photo: "works/voan-am", alt: "Rèm voan và rèm vải chạy hết chiều rộng cửa" },
    ],
  },
  {
    slug: "rem-mai-che",
    name: "Rèm mái che",
    photo: "types/mai-che",
    alt: "Minh hoạ rèm xếp kéo ngang giếng trời",
    illustrative: true,
    line: "Dịu nắng cho giếng trời, sân thượng",
    intro: "Rèm chạy ngang dưới mái kính. Trưa nắng thì kéo kín, chiều mát thì thu gọn về một đầu để lấy lại trời. Kích thước làm theo khung mái thực tế.",
    materials: [
      { name: "Vải che nắng", text: "Vải dày, bền màu, chọn theo hướng nắng của mái." },
      { name: "Hệ dây hoặc ray", text: "Giữ mặt rèm căng khi nằm ngang trên cao." },
      { name: "Cách đóng mở", text: "Kéo tay với mái thấp, gắn động cơ với mái cao." },
    ],
    uses: [
      { room: "Giếng trời nhà phố", text: "Giữ ánh sáng tự nhiên, bớt nóng cầu thang và bếp." },
      { room: "Sân thượng, ban công mái kính", text: "Có bóng mát để ngồi cả buổi trưa." },
      { room: "Quán cà phê sân vườn", text: "Đổi độ che theo giờ nắng trong ngày." },
    ],
    gallery: [],
  },
  {
    slug: "rem-voan-theu",
    name: "Rèm voan thêu",
    photo: "types/voan-theu",
    alt: "Rèm voan thêu cành lá và chim én trong nắng",
    line: "Nắng đi qua, hoạ tiết hiện lên",
    intro: "Voan sợi mộc thêu cành lá, chim én. Ban ngày nắng xuyên qua làm nổi từng mũi thêu, buổi tối tấm rèm lại thành một mảng nền nhẹ cho căn phòng.",
    materials: [
      { name: "Voan sợi mộc", text: "Bề mặt có gân sợi tự nhiên, rủ mềm." },
      { name: "Hoạ tiết thêu", text: "Cành lá, chim én, hoa nhỏ. Xem mẫu trực tiếp tại cửa hàng." },
      { name: "Lai và ly", text: "Lai rộng cho rèm đứng dáng, ly may theo khổ cửa." },
    ],
    uses: [
      { room: "Phòng khách", text: "Dùng một lớp để giữ sáng, hoặc lót sau rèm vải." },
      { room: "Góc đọc sách", text: "Lọc nắng vừa đủ, vẫn thấy cây ngoài cửa." },
      { room: "Phòng ngủ", text: "Ghép với lớp rèm dày khi cần ngủ tối." },
    ],
    gallery: [
      { photo: "fabric/en-room", alt: "Rèm voan thêu chim én cạnh rèm sáo gỗ" },
      { photo: "fabric/canh-la-close", alt: "Tay nâng mép voan hoạ tiết cành lá" },
      { photo: "fabric/canh-la-room", alt: "Lai rèm voan cành lá chạm sàn gỗ" },
      { photo: "detail/lai-voan", alt: "Lai rèm voan viền nâu trong nắng" },
    ],
  },
  {
    slug: "rem-vintage",
    name: "Rèm vintage",
    photo: "types/vintage",
    alt: "Rèm xanh ngọc hoa nhí vén hai bên cửa gỗ",
    line: "Hoa nhí, chim muông, kẻ caro",
    intro: "Dòng vải hoạ tiết cho nhà thích đồ gỗ và ánh đèn vàng. Cùng một mẫu vải có thể may thêm gối, khăn trải bàn để cả phòng ăn khớp với nhau.",
    materials: [
      { name: "Vải in hoạ tiết", text: "Nền mộc, hoa và chim in sắc nét, rủ dày dặn." },
      { name: "Kiểu may", text: "Ly chụm, bèo nhún hoặc luồn thanh, hợp với cây treo gỗ, sắt." },
      { name: "Đồ may cùng", text: "Dây vén, vỏ gối, khăn chạy bàn cùng mẫu vải." },
    ],
    uses: [
      { room: "Phòng ngủ", text: "Hoạ tiết lớn làm điểm nhìn thay cho tranh treo." },
      { room: "Bếp và bàn ăn", text: "Rèm ngắn hoa nhí cho cửa sổ trên chậu rửa." },
      { room: "Phòng của bé", text: "Mẫu khu rừng xanh lá, vui mắt mà không gắt." },
    ],
    gallery: [
      { photo: "fabric/chim", alt: "Rèm hoạ tiết chim và hoa bên đèn bàn" },
      { photo: "fabric/moc-lan-close", alt: "Rèm mộc lan xanh mint cạnh ghế bành" },
      { photo: "fabric/cam-close", alt: "Rèm hoa cam nâu trong phòng ngủ" },
      { photo: "fabric/rung-room", alt: "Rèm khu rừng xanh lá trong phòng bé" },
      { photo: "fabric/thuy-mac", alt: "Rèm hoa xám tro trên cây treo đen" },
      { photo: "fabric/ngoc-close", alt: "Rèm xanh ngọc cạnh ghế mây" },
    ],
  },
  {
    slug: "rem-hai-lop",
    name: "Rèm vải hai lớp",
    photo: "types/hai-lop",
    alt: "Rèm vải be và voan trắng sau bàn ăn đá",
    line: "Vải dày bên ngoài, voan mỏng bên trong",
    intro: "Bộ rèm có mặt ở phần lớn công trình cửa hàng đã làm. Ban ngày kéo voan để lấy sáng, tối kéo thêm lớp vải để kín đáo. Đi cùng khe trần hắt sáng thì rất đẹp.",
    materials: [
      { name: "Lớp vải", text: "Vải trơn hoặc có gân, các tông be, xám, nâu." },
      { name: "Lớp voan", text: "Voan trắng mềm, rủ đều, giữ phòng sáng." },
      { name: "Ray đôi", text: "Hai lớp chạy độc lập, giấu gọn trong khe trần." },
    ],
    uses: [
      { room: "Phòng khách", text: "Làm nền cho cả phòng, hợp cửa kính ra ban công." },
      { room: "Phòng ngủ", text: "Kéo lớp vải khi ngủ, kéo voan khi thức dậy." },
      { room: "Cửa góc chữ L", text: "Ray uốn theo góc tường, rèm chạy liền mạch." },
    ],
    gallery: [
      { photo: "works/goc-kinh", alt: "Rèm xám và voan trắng ở góc kính căn hộ" },
      { photo: "works/cua-lon", alt: "Rèm xám vén hai bên cửa lớn" },
      { photo: "works/goc-chu-l", alt: "Rèm be và voan ở cửa góc chữ L" },
      { photo: "works/goc-voan", alt: "Voan trắng ôm góc phòng" },
      { photo: "works/biet-thu-xam", alt: "Rèm xám đậm quanh bàn ăn có cành hoa" },
      { photo: "works/voan-am", alt: "Voan trong ánh đèn hắt trần" },
    ],
  },
];

export const typeBySlug = (slug: string) => types.find((t) => t.slug === slug);

/**
 * Mẫu vải trong phòng thử rèm. Ảnh chụp mẫu nằm ở public/textures/<id>.avif, ảnh căn phòng ở "fabric/<id>".
 * size: cỡ một ô hoạ tiết (ngang, cao) so với chiều cao cửa.
 */
export type Fabric = { id: string; photo: PhotoName; name: string; text: string; roomAlt: string; size: readonly [number, number] };
export const fabrics: Fabric[] = [
  { id: "ngoc", photo: "fabric/ngoc", name: "Hoa nhí xanh ngọc", text: "Hoa trắng nhỏ trên nền ngọc, đẹp nhất cạnh khung cửa gỗ.", roomAlt: "Rèm xanh ngọc hoa nhí trong phòng ăn", size: [0.32, 0.32] },
  { id: "chim", photo: "fabric/chim", name: "Chim và hoa vàng", text: "Nền trắng ngà, chim nâu, hoa vàng. May gối cùng bộ được.", roomAlt: "Rèm chim và hoa vàng cạnh đèn bàn", size: [0.36, 0.36] },
  { id: "dem", photo: "fabric/dem", name: "Mộc lan đêm", text: "Hoa trắng nổi trên nền xanh đen, dành cho phòng nhiều sáng.", roomAlt: "Rèm mộc lan xanh đen bên cửa chớp trắng", size: [0.3, 0.3] },
  { id: "hong", photo: "fabric/hong", name: "Hồng nhí chấm bi", text: "Nền mộc, hồng nhỏ thưa. Dịu mắt cho phòng ngủ.", roomAlt: "Rèm hồng nhí phối caro đỏ mận", size: [0.36, 0.36] },
  { id: "caro", photo: "fabric/caro", name: "Caro đỏ mận", text: "Kẻ to, tông ấm. Treo riêng hoặc phối với vải hoa nhỏ.", roomAlt: "Rèm caro đỏ mận phối vải hoa", size: [0.4, 0.72] },
  { id: "thuy-mac", photo: "fabric/thuy-mac", name: "Hoa xám thuỷ mặc", text: "Cánh hoa lớn loang như mực, hợp tường xám và đồ gỗ tối.", roomAlt: "Rèm hoa xám trên cây treo đen", size: [0.42, 0.42] },
  { id: "canh-hoa", photo: "fabric/canh-hoa", name: "Cành hoa trên nền xám", text: "Cành dài vẽ như tranh lụa, treo cao sát trần thì đẹp.", roomAlt: "Rèm cành hoa xám xanh trong phòng ăn", size: [0.44, 0.44] },
];
export const textureOf = (id: string) => `/textures/${id}.avif`;
/** Bản nhỏ cho nút chọn mẫu và form. */
export const swatchOf = (id: string) => `/textures/${id}-s.avif`;

export const works: { photo: PhotoName; title: string; alt: string }[] = [
  { photo: "works/goc-kinh", title: "Góc kính căn hộ, rèm xám và voan", alt: "Rèm xám và voan trắng ở góc kính căn hộ" },
  { photo: "works/phong-an", title: "Phòng ăn tông be", alt: "Rèm be sau bàn ăn mặt đá và đèn chùm" },
  { photo: "works/sao-trang", title: "Rèm sáo trắng", alt: "Rèm sáo trắng dưới khe trần hắt sáng" },
  { photo: "works/biet-thu-xam", title: "Phòng ăn nhìn ra vườn", alt: "Rèm xám đậm quanh bàn ăn có cành hoa" },
  { photo: "works/goc-chu-l", title: "Cửa góc chữ L", alt: "Rèm be và voan ở cửa góc chữ L" },
  { photo: "works/bep-toi", title: "Bếp liền phòng ăn, rèm sát trần", alt: "Rèm cao sát trần trong phòng ăn tông tối" },
  { photo: "works/vai-la", title: "Rèm hoạ tiết lá, lót voan", alt: "Rèm hoạ tiết lá mở một nửa trước lớp voan" },
  { photo: "works/man-vang", title: "Màn vàng nghệ sau vòm xanh", alt: "Rèm vàng nghệ trong phòng ngủ tường xanh rêu" },
  { photo: "works/cua-lon", title: "Cửa lớn hướng thành phố", alt: "Rèm xám vén hai bên cửa lớn" },
  { photo: "works/tuong-xam", title: "Rèm xám cao sát trần, phào cổ điển", alt: "Rèm xám cao sát trần cạnh đèn tường" },
];

/** Hai nhóm khách chính. Mã `id` cũng là lựa chọn trong form đặt lịch. */
export const needs: { id: string; title: string; short: string; photo: PhotoName; alt: string; tips: string[]; action: string }[] = [
  {
    id: "nha-moi", title: "Nhà mới, đang hoàn thiện", short: "Nhà mới", photo: "works/goc-chu-l", alt: "Căn hộ mới còn trống, rèm be và voan ở cửa góc chữ L",
    tips: [
      "Hẹn đo trước khi đóng trần thạch cao, để còn kịp chừa khe giấu ray.",
      "Muốn rèm tự động thì báo sớm, thợ điện chờ sẵn dây ở đầu ray.",
      "Màu rèm nên chốt sau sàn và sofa. Có bản vẽ hay ảnh phòng thì gửi trước.",
    ],
    action: "Đặt lịch cho nhà mới",
  },
  {
    id: "thay-rem", title: "Nhà đang ở, muốn thay rèm cũ", short: "Thay rèm cũ", photo: "detail/phong-ngu", alt: "Phòng ngủ ấm với rèm vải và mành gỗ",
    tips: [
      "Chụp tấm rèm và thanh ray đang dùng, chụp cả phòng từ phía cửa ra vào.",
      "Ghi lại điều đang khó chịu: chói, nóng, thiếu kín đáo hay chỉ là chán màu.",
      "Giữ sofa và màu tường thì chọn vải theo hai thứ đó, phòng sẽ mới mà không lạc.",
    ],
    action: "Đặt lịch thay rèm",
  },
];

export const steps = [
  { title: "Gọi hoặc nhắn", text: "Gửi vài tấm ảnh khung cửa, nói loại rèm bạn đang thích. Chưa biết chọn gì cũng được." },
  { title: "Đo tại nhà", text: "Người của cửa hàng tới đo từng ô cửa, xem hướng nắng và khe trần." },
  { title: "Chọn vải", text: "Sờ mẫu thật, đặt cạnh sofa và màu tường nhà bạn rồi mới chốt." },
  { title: "May và lắp", text: "Rèm may theo số đo, treo lên, chỉnh ly cho rủ đều. Xong là về nhà thôi." },
];

export const districts = ["Hai Bà Trưng", "Hoàn Kiếm", "Ba Đình", "Đống Đa", "Cầu Giấy", "Thanh Xuân", "Hoàng Mai", "Long Biên", "Tây Hồ", "Nam Từ Liêm", "Bắc Từ Liêm", "Hà Đông", "Khu vực khác"];
