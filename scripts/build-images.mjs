/**
 * Dựng ảnh: photos-data/ (ảnh gốc) → public/images/*.avif và src/data/image-sizes.json.
 * Mỗi mục: [số đầu tên file, vùng cắt [x, y, rộng, cao] theo % (null = trọn ảnh), tuỳ chọn].
 * Ảnh công trình của khách có dòng chữ in sẵn ở đáy (và logo ở góc), nên vùng cắt bỏ các phần đó.
 * Chạy: npm run images            (tất cả)
 *       npm run images -- types/   (chỉ các ảnh có tên bắt đầu như vậy)
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT = "public/images";
/** Nén ảnh: đã so mắt với bản gốc ở mức phóng 100%. Giảm quality nếu cần nhẹ hơn. */
const AVIF = { quality: 50, effort: 6, chromaSubsampling: "4:2:0" };
const WIDTHS = [480, 640, 828, 1080, 1280, 1920]; // khớp deviceSizes trong next.config.ts

const jobs = {
  // Hero phủ kín màn hình: phóng nhẹ lên 1920 bằng lanczos cho màn hình lớn
  "hero/room": ["7", null, { upTo: 1920 }],
  // Khung cảnh của ba mô phỏng (Pexels 7101234, 3404375)
  "scene/window": ["window-7101234", [0, 8, 100, 68]],
  "scene/skylight": ["skylight-3404375", null],
  "scene/sheer": ["8", [20, 7, 56, 78], { upTo: 1280 }],
  "scene/garden": ["118", [0, 0, 34, 37], { upTo: 1280, blur: 9 }],
  // Loại rèm
  "types/cau-vong": ["window-7101234", [22, 8, 78, 68], { zebra: true }],
  "types/tu-dong": ["45", null],
  "types/mai-che": ["skylight-3404375", null, { shade: true }],
  "types/voan-theu": ["53", null],
  "types/vintage": ["87", null],
  "types/hai-lop": ["10", [0, 0, 100, 92]],
  // Công trình thật
  "works/goc-kinh": ["11", null],
  "works/phong-an": ["10", [0, 0, 100, 92]],
  "works/biet-thu-xam": ["1", [0, 0, 75, 87]],
  "works/sao-trang": ["5", [0, 0, 100, 92]],
  "works/goc-chu-l": ["28", null],
  "works/cua-lon": ["8", [0, 0, 100, 91]],
  "works/bep-toi": ["45", null],
  "works/vai-la": ["42", [0, 0, 91, 100]],
  "works/goc-voan": ["33", null],
  "works/kin-tuong": ["44", null],
  "works/tuong-xam": ["2", [27, 0, 73, 87]],
  "works/voan-am": ["9", [6, 0, 94, 91]],
  "works/man-vang": ["21", null],
  "works/cao-tran": ["47", [0, 0, 100, 74]],
  // Ảnh phụ
  "detail/lai-voan": ["59", null],
  "detail/chong-vai": ["50", null],
  "detail/cham-vai": ["67", null],
  "detail/phong-ngu": ["19", null],
  // Mẫu vải: ảnh cùng hoạ tiết trong phòng thật
  "fabric/ngoc": ["87", null],
  "fabric/canh-hoa": ["102", null],
  "fabric/hong": ["71", [0, 0, 100, 92]],
  "fabric/caro": ["72", [0, 0, 100, 90]],
  "fabric/dem": ["120", null],
  "fabric/thuy-mac": ["131", null],
  "fabric/chim": ["81", null],
  // Ảnh trong trang chi tiết voan và vintage
  "fabric/en-room": ["49", null],
  "fabric/canh-la-room": ["61", null],
  "fabric/canh-la-close": ["48", [12, 0, 88, 100]],
  "fabric/moc-lan-close": ["111", null],
  "fabric/cam-close": ["97", null],
  "fabric/rung-room": ["103", null],
  "fabric/ngoc-close": ["83", null],
};

/**
 * Mẫu vải chụp phẳng → texture vuông cho rèm WebGL. Bốn góc [x, y] theo % ảnh gốc: trên trái, trên phải, dưới phải, dưới trái.
 * flat: mức san phẳng bóng đổ trong ảnh chụp (0 đến 1). mirror: vải kẻ thì soi gương, còn lại cắt mép liền mạch. tint: khử cả sắc đèn vàng loang trên vải.
 */
const textures = {
  ngoc: { id: "69", quad: [[12, 33], [87, 32], [94, 82], [5, 83]], flat: 0.9 },
  "canh-hoa": { id: "70", quad: [[13, 42], [77, 37], [94, 78], [10, 86]], flat: 0.6 },
  hong: { id: "91", quad: [[13, 29], [87, 28], [95, 83], [6, 84]], flat: 0.9 },
  caro: { id: "89", quad: [[12.5, 29], [49, 29], [48, 78], [5.5, 78]], flat: 0.5, mirror: true },
  dem: { id: "119", quad: [[29.5, 29.5], [90, 42], [71, 88], [10.5, 67]], flat: 0.25 },
  "thuy-mac": { id: "133", quad: [[36, 14], [95, 28], [83, 89], [8, 57]], flat: 0.35 },
  chim: { id: "100", quad: [[11, 36], [82, 36], [87, 84], [13, 85]], flat: 0.85, tint: true },
};

const pool = ["photos-data/photos", "photos-data/stock"].flatMap((d) => readdirSync(d).map((f) => path.join(d, f)));
const find = (id) => pool.find((f) => new RegExp(`^${id}[_.]`).test(path.basename(f)));

/** Vẽ rèm cầu vồng lên ô cửa của ảnh minh hoạ (toạ độ theo % vùng đã cắt). */
function zebra(w, h) {
  const left = w * 0.185, top = h * 0.066, bottom = h * 0.768, band = h * 0.026;
  let s = "";
  for (let y = top, i = 0; y < bottom; y += band, i++)
    s += `<rect x="${left}" y="${y}" width="${w - left}" height="${Math.min(band, bottom - y) + 0.5}" fill="${i % 2 ? "#f3ece0" : "#a4937f"}" fill-opacity="${i % 2 ? 0.62 : 1}"/>`;
  return `<svg width="${w}" height="${h}"><defs><linearGradient id="g"><stop offset="0" stop-color="#241a12" stop-opacity=".34"/><stop offset=".25" stop-color="#241a12" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient></defs>${s}<rect x="${left}" y="${top}" width="${w - left}" height="${bottom - top}" fill="url(#g)"/><rect x="${left}" y="${bottom}" width="${w - left}" height="${h * 0.012}" fill="#cfc3b2"/></svg>`;
}
/** Vẽ rèm xếp kéo ngang nửa giếng trời. */
function shade(w, h) {
  const x = w * 0.117, y = h * 0.136, W = w * 0.46, H = h * 0.742, n = 9;
  return `<svg width="${w}" height="${h}"><defs><linearGradient id="p" x1="0" x2="${W / n}" gradientUnits="userSpaceOnUse" spreadMethod="repeat"><stop offset="0" stop-color="#cfc0a9"/><stop offset=".12" stop-color="#e9dfcf"/><stop offset=".6" stop-color="#f8f2e8"/><stop offset="1" stop-color="#dccfba"/></linearGradient></defs><g transform="translate(${x} ${y})"><rect width="${W}" height="${H}" fill="url(#p)" fill-opacity=".96"/><rect x="${W}" width="${w * 0.006}" height="${H}" fill="#fff"/></g></svg>`;
}

const SIZES = "src/data/image-sizes.json";
const only = process.argv.slice(2);
const sizes = only.length && existsSync(SIZES) ? JSON.parse(readFileSync(SIZES, "utf8")) : {};
const queue = Object.entries(jobs).filter(([name]) => !only.length || only.some((p) => name.startsWith(p)));
async function worker() {
  for (let job; (job = queue.shift()); ) {
    const [name, [id, crop, opt = {}]] = job;
    const file = find(id);
    if (!file) throw new Error(`Không thấy ảnh gốc ${id} cho ${name}`);
    let input = sharp(file);
    const { width: w, height: h } = await input.metadata();
    if (id.startsWith("window")) {
      // Làm mờ tờ quảng cáo ngoài cửa sổ
      const box = { left: Math.round(w * 0.57), top: Math.round(h * 0.45), width: Math.round(w * 0.165), height: Math.round(h * 0.075) };
      const patch = await sharp(file).extract(box).blur(26).toBuffer();
      input = sharp(await sharp(file).composite([{ input: patch, left: box.left, top: box.top }]).modulate({ brightness: 1.14 }).jpeg({ quality: 95 }).toBuffer());
    }
    const [x, y, cw, ch] = crop ?? [0, 0, 100, 100];
    const left = Math.round((w * x) / 100), top = Math.round((h * y) / 100);
    const width = Math.min(w - left, Math.round((w * cw) / 100)), height = Math.min(h - top, Math.round((h * ch) / 100));
    let cut = await input.extract({ left, top, width, height }).toBuffer();
    const art = opt.zebra ? zebra(width, height) : opt.shade ? shade(width, height) : null;
    if (art) cut = await sharp(cut).composite([{ input: Buffer.from(art) }]).jpeg({ quality: 95 }).toBuffer();
    if (opt.blur) cut = await sharp(cut).blur(opt.blur).jpeg({ quality: 95 }).toBuffer();
    const max = Math.max(width, opt.upTo ?? 0);
    mkdirSync(path.dirname(path.join(OUT, name)), { recursive: true });
    for (const size of WIDTHS.filter((s, i) => i === 0 || WIDTHS[i - 1] < max))
      await sharp(cut).resize({ width: Math.min(size, max), kernel: "lanczos3" }).avif(AVIF).toFile(path.join(OUT, `${name}-${size}.avif`));
    sizes[name] = [max, Math.round((height * max) / width)];
  }
}

/**
 * Cắt mép để vải lặp lại liền mạch theo chiều ngang: chồng hai mép lên nhau rồi cắt theo đường ít lệch màu nhất,
 * nên hoa lá không bị xẻ thẳng. Gọi lần nữa trên ảnh xoay 90 độ để có chiều dọc.
 */
function seamless(src, W, H, lap) {
  const M = W - lap;
  const px = (x, y, c) => src[(y * W + x) * 3 + c];
  const cost = [];
  for (let y = 0; y < H; y++) {
    cost.push(Float64Array.from({ length: lap }, (_, x) => {
      let d = 0;
      for (let c = 0; c < 3; c++) d += (px(x, y, c) - px(M + x, y, c)) ** 2;
      return d + (y ? Math.min(cost[y - 1][Math.max(0, x - 1)], cost[y - 1][x], cost[y - 1][Math.min(lap - 1, x + 1)]) : 0);
    }));
  }
  const cut = new Array(H);
  cut[H - 1] = cost[H - 1].indexOf(Math.min(...cost[H - 1]));
  for (let y = H - 2; y >= 0; y--) {
    const near = [cut[y + 1] - 1, cut[y + 1], cut[y + 1] + 1].filter((x) => x >= 0 && x < lap);
    cut[y] = near.reduce((a, b) => (cost[y][b] < cost[y][a] ? b : a));
  }
  const out = Buffer.alloc(M * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < M; x++) {
    const own = x >= lap ? 1 : Math.min(1, Math.max(0, (x - cut[y] + 4) / 8)); // viền mềm 8px quanh đường cắt
    for (let c = 0; c < 3; c++) out[(y * M + x) * 3 + c] = px(x, y, c) * own + (own < 1 ? px(M + x, y, c) * (1 - own) : 0);
  }
  return [out, M, H];
}
const turn = (src, W, H) => {
  const out = Buffer.alloc(src.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) src.copy(out, (x * H + y) * 3, (y * W + x) * 3, (y * W + x) * 3 + 3);
  return [out, H, W];
};

/** Nắn mẫu vải về hình vuông 512 (phép chiếu phối cảnh), san bớt bóng đổ. */
async function texture([name, { id, quad, flat, tint, mirror }]) {
  const N = 640;
  const { data, info } = await sharp(find(id)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const [p0, p1, p2, p3] = quad.map(([x, y]) => [(x / 100) * info.width, (y / 100) * info.height]);
  const [dx1, dy1, dx2, dy2] = [p1[0] - p2[0], p1[1] - p2[1], p3[0] - p2[0], p3[1] - p2[1]];
  const [sx, sy] = [p0[0] - p1[0] + p2[0] - p3[0], p0[1] - p1[1] + p2[1] - p3[1]];
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det, h = (dx1 * sy - sx * dy1) / det;
  const a = p1[0] - p0[0] + g * p1[0], b = p3[0] - p0[0] + h * p3[0], d = p1[1] - p0[1] + g * p1[1], e = p3[1] - p0[1] + h * p3[1];
  const out = Buffer.alloc(N * N * 3);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = (x + 0.5) / N, v = (y + 0.5) / N, w = g * u + h * v + 1;
    const X = (a * u + b * v + p0[0]) / w, Y = (d * u + e * v + p0[1]) / w;
    const x0 = Math.floor(X), y0 = Math.floor(Y), fx = X - x0, fy = Y - y0;
    for (let c = 0; c < 3; c++) {
      const at = (i, j) => data[(Math.min(info.height - 1, j) * info.width + Math.min(info.width - 1, i)) * 3 + c];
      out[(y * N + x) * 3 + c] = (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy;
    }
  }
  const raw = { raw: { width: N, height: N, channels: 3 } };
  const soft = await sharp(out, raw).blur(70).raw().toBuffer();
  const lum = (buf, i) => buf[i] * 0.3 + buf[i + 1] * 0.59 + buf[i + 2] * 0.11;
  const tone = [0, 0, 0];
  let mean = 0;
  for (let i = 0; i < soft.length; i += 3) mean += lum(soft, i);
  mean /= N * N;
  for (let i = 0; i < soft.length; i++) tone[i % 3] += soft[i] / (N * N);
  // Sắc đích: trung hoà nửa đường về trắng ngà
  const aim = tone.map((v, c) => v * 0.35 + mean * [1.02, 1, 0.95][c] * 0.65);
  for (let i = 0; i < out.length; i += 3) {
    const k = 1 + (mean / lum(soft, i) - 1) * flat;
    for (let c = 0; c < 3; c++) out[i + c] = Math.min(255, out[i + c] * (tint ? 1 + (aim[c] / soft[i + c] - 1) * flat : k));
  }
  mkdirSync("public/textures", { recursive: true });
  let tile;
  if (mirror) {
    const quarter = await sharp(out, raw).resize(256).raw().toBuffer();
    const q = { raw: { width: 256, height: 256, channels: 3 } };
    const flop = await sharp(quarter, q).flop().raw().toBuffer();
    const [flip, both] = await Promise.all([sharp(quarter, q).flip().raw().toBuffer(), sharp(flop, q).flip().raw().toBuffer()]);
    tile = await sharp({ create: { width: 512, height: 512, channels: 3, background: "#fff" } })
      .composite([[quarter, 0, 0], [flop, 256, 0], [flip, 0, 256], [both, 256, 256]].map(([input, left, top]) => ({ input, ...q, left, top }))).removeAlpha().raw().toBuffer();
  } else {
    const [b, w, h] = turn(...seamless(...turn(...seamless(out, N, N, 150)), 150));
    tile = await sharp(b, { raw: { width: w, height: h, channels: 3 } }).resize(512, 512, { fit: "fill" }).raw().toBuffer();
  }
  const fabric = sharp(tile, { raw: { width: 512, height: 512, channels: 3 } }).modulate({ brightness: 1.06 });
  await fabric.clone().avif(AVIF).toFile(`public/textures/${name}.avif`);
  await fabric.clone().resize(200).avif(AVIF).toFile(`public/textures/${name}-s.avif`);
}

/** Logo gốc nền trắng → PNG trong suốt; bản sáng cho nền tím (giữ trái tim và dải lụa cam). */
async function logo() {
  const { data, info } = await sharp(find("903825630")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const light = Buffer.from(data);
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const a = Math.min(1, Math.max(0, (250 - Math.min(r, g, b)) / 165));
    const un = (c) => (a ? Math.max(0, Math.min(255, (c - 255 * (1 - a)) / a)) : 0);
    const c = [un(r), un(g), un(b)];
    const orange = c[0] > 190 && c[1] > 90;
    [0, 1, 2].forEach((k) => { data[i + k] = c[k]; light[i + k] = orange ? c[k] : [251, 246, 238][k]; });
    data[i + 3] = light[i + 3] = a * 255;
  }
  const raw = { raw: { width: info.width, height: info.height, channels: 4 } };
  await sharp(data, raw).trim().resize({ height: 200 }).avif({ quality: 62, effort: 6 }).toFile("public/logo.avif");
  await sharp(light, raw).trim().resize({ height: 340 }).avif({ quality: 62, effort: 6 }).toFile("public/logo-light.avif");
  // Dấu nhận diện (chữ L và trái tim) chạy trên thanh ray
  await sharp("favicon-love-is-you/icon-512.png").trim({ background: "#ffffff", threshold: 20 }).resize(120, 120, { fit: "contain", background: "#ffffff" }).webp({ quality: 90, effort: 6 }).toFile("public/mark.webp");
}

/** Vân vải lanh lặp được, phủ lên các mô phỏng. */
async function linen() {
  const n = 220, px = Buffer.alloc(n * n * 4);
  const row = Array.from({ length: n }, () => Math.random()), col = Array.from({ length: n }, () => Math.random());
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const v = (row[y] * 0.3 + col[x] * 0.22 + Math.random() * 0.5 - 0.51) * 1.2;
    const i = (y * n + x) * 4;
    px[i] = px[i + 1] = px[i + 2] = v > 0 ? 255 : 60;
    px[i + 3] = Math.min(38, Math.abs(v) * 60);
  }
  await sharp(px, { raw: { width: n, height: n, channels: 4 } }).png({ palette: true, colours: 16, effort: 10 }).toFile("public/linen.png");
}

mkdirSync(OUT, { recursive: true });
await Promise.all([worker(), worker(), worker(), worker(), logo(), linen(), ...Object.entries(textures).map(texture)]);
await sharp(find("7")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 78, mozjpeg: true }).toFile(`${OUT}/og.jpg`);
writeFileSync(SIZES, JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()), null, 2) + "\n");
console.log(`Đã dựng ${Object.keys(sizes).length} ảnh`);
