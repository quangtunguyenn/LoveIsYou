/**
 * Rèm vải mô phỏng bằng WebGL (không thư viện). Hai cánh trái, phải; mỗi cánh có số nếp gấp cố định
 * nên càng kéo gọn thì nếp càng dày và sâu, giống rèm thật.
 */
export type CurtainState = {
  /** Bề rộng cánh trái / phải, theo phần của chiều ngang khung. */
  l: number;
  r: number;
  /** Độ vén bằng dây buộc, 0 đến 1. */
  lt: number;
  rt: number;
  /** Tay lướt trên vải: vị trí theo phần của khung, và lực đẩy (âm sang trái, dương sang phải). */
  touch?: { x: number; y: number; push: number };
};
type Rgb = [number, number, number];
export type CurtainLook = { base: Rgb; tie: Rgb; /** Độ bóng nhung, 0 đến 1. */ sheen: number; /** Bề ngang một nếp khi căng, theo chiều cao khung. */ fold: number; /** Bóng lá in trên vải, 0 đến 1. */ sun?: number; /** Mặc được mẫu vải thật qua hàm wear(). */ wearable?: boolean };

export const linenLook: CurtainLook = { base: [0.965, 0.93, 0.875], tie: [0.557, 0.165, 0.31], sheen: 0, fold: 0.085, sun: 1 };
export const velvetLook: CurtainLook = { base: [0.235, 0.17, 0.355], tie: [0.91, 0.635, 0.227], sheen: 1, fold: 0.075 };
export const fabricLook: CurtainLook = { ...linenLook, sun: 0.45, fold: 0.11, wearable: true };

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 uRes;uniform vec4 uS;uniform vec3 uBase,uTie;uniform float uT,uSheen,uFold,uPx,uSun;uniform vec3 uTouch;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
#ifdef WEAR
uniform sampler2D uA,uB;uniform vec4 uSize;uniform float uDrop;
// Vải mới (uB) thả từ trên xuống, phủ lên vải cũ (uA)
vec3 cloth(vec2 q){
  float hem=uDrop*1.24-.1+sin(q.x*7.+uT*1.5)*.02;
  vec3 a=texture2D(uA,q/uSize.xy).rgb*(1.-.4*exp(-max(0.,q.y-hem)/.035)*step(.001,uDrop));
  return mix(a,texture2D(uB,q/uSize.zw).rgb,smoothstep(0.,.005,hem-q.y));
}
#endif
// Bóng cành lá ngoài cửa sổ in lên vải, đung đưa chậm. Trả về 0 (bóng) đến 1 (nắng)
float spray(vec2 p,float soft,float seed){
  float dark=0.;
  vec2 id=floor(p-.5);
  for(int i=0;i<4;i++){
    vec2 c=id+vec2(mod(float(i),2.),floor(float(i)*.5));
    float h=hash(c+seed),g=hash(c.yx+seed+3.7);
    float a=-.75+(h-.5)*1.7+sin(uT*.8+h*9.)*.07;
    vec2 q=p-c-vec2(h,g)*.55-.22;
    q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
    float d=abs(q.y)-.17*(1.-q.x*q.x*4.6);
    dark=max(dark,(1.-smoothstep(-soft,soft,d))*step(.3,noise(c*.45+seed)));
  }
  return dark;
}
float leaves(vec2 p){
  vec2 w=vec2(sin(uT*.42)*.03+sin(uT*.97)*.01,cos(uT*.33)*.02);
  float d=max(spray((p+w)*5.2,.07,1.),spray((p+w*1.7)*3.4+5.,.13,8.)*.75);
  return 1.-d*smoothstep(.3,.62,noise(p*1.5+w+2.));
}
const float K=.64;
float edge(float y,float w,float t){
  float wk=w*mix(1.,.5,t);
  float up=wk+(w-wk)*pow(max(0.,1.-pow(min(y/K,1.),2.4)),.62);
  float dn=wk+(w*mix(1.,.78,t)-wk)*smoothstep(0.,1.,(y-K)/(1.-K));
  return (y<K?up:dn)+sin(uT*.7+y*2.6)*.0035*(.3+y)*(1.-t*.6);
}
#ifdef WEAR
const float uTrim=0.;
#else
const float uTrim=.85;
#endif
vec4 panel(float x,float y,float w,float t,float full,float push){
  float e=edge(y,w,t);
  float d=x-e;
  if(d>0.){float s=exp(-d/.035)*.34*smoothstep(0.,.05,w);return vec4(vec3(.09,.05,.06)*s,s);}
  float u=x/max(e,1e-4);
  float n=floor(full/uFold)+.42;
  float c=clamp(e/full,0.,1.);
#ifdef WEAR
  float depth=mix(1.,.72,smoothstep(.2,1.,c));
#else
  float depth=mix(1.,mix(.36,.78,uSheen),smoothstep(.2,1.,c));
#endif
  float ph=u*n+(noise(vec2(u*n*.55,y*1.1+uT*.05))-.5)*.75+(noise(vec2(u*n*1.7+9.,y*2.3))-.5)*.2;
  ph+=push;
  float a=6.28318*ph;
  float s=.5+.5*cos(a);
  float g=-sin(a);
  float lit=.5+.5*g;
  float ao=mix(1.,mix(mix(.68,.4,uSheen),1.,pow(s,.7)),depth);
  vec3 col=uBase;
#ifdef WEAR
  // Đỉnh nếp quay mặt ra ngoài nên hoạ tiết giãn, hai sườn nếp thì dồn lại
  col=cloth(vec2((u*n-sin(a)*.1*depth)/n*full,y))*1.12;
#endif
  col*=mix(vec3(1.),vec3(1.,.965,.9),(1.-s)*depth*(1.-uSheen));
  vec3 warm=mix(vec3(1.03,1.,.96),vec3(.89,.835,.755),1.-lit);
  col*=mix(vec3(1.),warm,.35+.65*depth)*ao;
  col+=uSheen*uBase*(pow(s,3.)*.5+pow(lit,6.)*.3)*depth;
  vec2 q=vec2(u*full,y);
  float weave=noise(q*vec2(620.,46.))*.6+noise(q*vec2(40.,620.))*.6-.6;
  col*=1.+weave*mix(.075,.16,uSheen);
  col*=mix(.72,1.,smoothstep(0.,.05,y));
  col*=mix(1.,.93,smoothstep(.75,1.,y));
  float in_=-d;
  col*=mix(.86,1.,smoothstep(0.,.004,abs(in_-.02)));
  col=mix(col,vec3(.91,.635,.227),(1.-smoothstep(uPx,uPx*2.2,abs(in_-uPx*2.)))*(1.-uSheen)*uTrim);
  float ty=y-K-.012*sin(u*3.1416);
  float tie=t*(1.-smoothstep(.0125,.0145,abs(ty)));
  col=mix(col*(1.-.35*t*exp(-abs(ty)/.02)),uTie*(.72+.38*s)*(1.-abs(ty)*18.),smoothstep(.55,.95,tie));
  float k=smoothstep(0.,uPx*1.5,in_);
  return vec4(col*k,k);
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uRes.y;
  float A=uRes.x/uRes.y,f=A*.5;
  vec2 h=p-vec2(uTouch.x*A,uTouch.y);
  float push=uTouch.z*exp(-dot(h,h)*16.);
  vec4 L=panel(p.x,p.y,uS.x*A,uS.z,f,-push);
  vec4 R=panel(A-p.x,p.y,uS.y*A,uS.w,f,push);
  vec4 c=L+R*(1.-L.a);
  if(uSun>0.)c.rgb*=mix(vec3(1.),mix(vec3(.86,.845,.85),vec3(1.03,1.02,.99),leaves(p)),uSun);
  gl_FragColor=c;
}`;

const MAX_PIXELS = 2.2e6; // giữ hình mượt trên màn hình lớn và máy yếu

/** Máy không có card đồ hoạ thì WebGL chạy bằng CPU và làm đứng cả trang: coi như không có WebGL. */
let noGpu = false;
function openGl(canvas: HTMLCanvasElement) {
  if (noGpu) return null;
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, failIfMajorPerformanceCaveat: true });
  const info = gl?.getExtension("WEBGL_debug_renderer_info");
  const name = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  noGpu = !gl || /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  return noGpu ? null : gl;
}

/** Rèm bằng CSS cho máy không có card đồ hoạ: cùng trạng thái đóng mở, chỉ co giãn hai cánh nên gần như không tốn CPU. */
function flatCurtain(canvas: HTMLCanvasElement, state: CurtainState, look: CurtainLook, onFrame?: (dt: number) => void, onReady?: () => void) {
  const shade = (k: number) => `rgb(${look.base.map((v) => Math.round(Math.min(1, v * k) * 255)).join(" ")})`;
  const deep = look.sheen ? 0.7 : 0.86; // vải sáng thì nếp nhạt, chữ nằm trên vẫn dễ đọc
  const folds = look.wearable
    ? "repeating-linear-gradient(to right, rgb(40 28 20 / 0.42) 0, transparent 2.2%, rgb(255 255 255 / 0.12) 4%, rgb(40 28 20 / 0.42) 7.14%)"
    : `repeating-linear-gradient(to right, ${shade(deep)} 0, ${shade(1)} 2.4%, ${shade(1.12)} 4%, ${shade(deep)} 7.14%)`;
  const box = document.createElement("div");
  box.setAttribute("aria-hidden", "true");
  box.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none";
  const [left, right] = (["left", "right"] as const).map((side) => {
    const cloth = document.createElement("div");
    cloth.style.cssText = `position:absolute;top:0;bottom:0;${side}:0;width:52%;transform-origin:${side};box-shadow:0 0 28px rgb(38 26 64 / 0.4);background:${folds}`;
    box.append(cloth);
    return cloth;
  });
  canvas.after(box);
  let shown = "";
  let frame = 0;
  let last = 0;
  const draw = (now: number) => {
    onFrame?.(last ? Math.min(0.12, (now - last) / 1000) : 0);
    last = now;
    const next = `${state.l.toFixed(4)} ${state.r.toFixed(4)}`;
    if (next !== shown) {
      shown = next;
      left.style.transform = `scaleX(${state.l / 0.52})`;
      right.style.transform = `scaleX(${state.r / 0.52})`;
    }
    frame = requestAnimationFrame(draw);
  };
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  }, { rootMargin: "15% 0px" });
  seen.observe(canvas);
  const ready = requestAnimationFrame(() => onReady?.());
  return {
    destroy: () => {
      cancelAnimationFrame(ready);
      cancelAnimationFrame(frame);
      seen.disconnect();
      box.remove();
    },
    wear: (src: string, size: readonly [number, number]) => {
      const h = canvas.clientHeight;
      for (const cloth of [left, right]) cloth.style.background = `${folds}, url(${src}) 0 0 / ${size[0] * h}px ${size[1] * h}px`;
    },
  };
}

/**
 * Vẽ liên tục khi khung còn trong màn hình. Máy không có card đồ hoạ thì dùng rèm CSS.
 * Shader biên dịch ở luồng của GPU, trang không phải đứng chờ; `onReady` chạy khi rèm bắt đầu vẽ được.
 */
export function createCurtain(canvas: HTMLCanvasElement, state: CurtainState, look: CurtainLook, onFrame?: (dt: number) => void, onReady?: () => void) {
  const gl = openGl(canvas);
  if (!gl) return flatCurtain(canvas, state, look, onFrame, onReady);
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, look.wearable ? source.replace("precision highp float;", "precision highp float;\n#define WEAR") : source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);

  let live: ReturnType<typeof run> | undefined;
  let wanted: Parameters<ReturnType<typeof run>["wear"]> | undefined;
  let waiting = 0;
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  const poll = () => {
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      waiting = requestAnimationFrame(poll);
      return;
    }
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }
    live = run(gl, program, canvas, state, look, onFrame);
    if (wanted) live.wear(...wanted);
    onReady?.();
  };
  waiting = requestAnimationFrame(poll);
  return {
    destroy: () => {
      cancelAnimationFrame(waiting);
      live?.destroy();
    },
    /** Thay vải: `size` là cỡ một ô hoạ tiết (ngang, cao) so với chiều cao khung. */
    wear: (src: string, size: readonly [number, number]) => {
      wanted = [src, size];
      live?.wear(src, size);
    },
  };
}

function run(gl: WebGLRenderingContext, program: WebGLProgram, canvas: HTMLCanvasElement, state: CurtainState, look: CurtainLook, onFrame?: (dt: number) => void) {
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const spot = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(spot);
  gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const uS = at("uS"), uT = at("uT"), uRes = at("uRes"), uPx = at("uPx"), uTouch = at("uTouch");
  gl.uniform3fv(at("uBase"), look.base);
  gl.uniform3fv(at("uTie"), look.tie);
  gl.uniform1f(at("uSheen"), look.sheen);
  gl.uniform1f(at("uFold"), look.fold);
  gl.uniform1f(at("uSun"), look.sun ?? 0);

  // Hai lớp vải: `under` đang treo, lớp kia thả xuống phủ lên
  const uDrop = at("uDrop"), uSize = at("uSize");
  const layers = look.wearable ? [gl.createTexture(), gl.createTexture()] : [];
  const sizes = [[1, 1], [1, 1]];
  let under = 0;
  let drop = 0;
  let falling = false;
  let request = 0;
  const bind = () => {
    [layers[under], layers[1 - under]].forEach((t, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
    });
    gl.uniform4f(uSize, sizes[under][0], sizes[under][1], sizes[1 - under][0], sizes[1 - under][1]);
  };
  const settle = () => {
    under = 1 - under;
    drop = 0;
    falling = false;
    bind();
  };
  if (look.wearable) {
    gl.uniform1i(at("uB"), 1);
    const plain = new Uint8Array([...look.base.map((v) => v * 255), 255]);
    layers.forEach((t) => {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, plain);
    });
    bind();
  }
  const wear = (src: string, size: readonly [number, number]) => {
    const id = ++request;
    const image = new Image();
    image.src = src;
    image.decode().then(() => {
      if (id !== request) return;
      if (falling) settle();
      sizes[1 - under] = [...size];
      bind(); // lớp trên đang ở TEXTURE1 và là texture hoạt động
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
      falling = true;
    }, () => {});
  };

  let visible = true;
  let detail = 1; // hạ dần khi máy vẽ không kịp
  const resize = () => {
    // Ra khỏi màn hình thì trả lại bộ nhớ đồ hoạ
    if (!visible) {
      canvas.width = canvas.height = 1;
      return;
    }
    const ratio = detail * Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(MAX_PIXELS / Math.max(1, canvas.clientWidth * canvas.clientHeight)));
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uPx, ratio / canvas.height);
  };

  let frame = 0;
  let last = 0;
  let time = 0;
  let slow = 0;
  const draw = (now: number) => {
    const dt = last ? Math.min(0.12, (now - last) / 1000) : 0;
    last = now;
    time += dt;
    // Chậm hơn 30 hình/giây một lúc liền: giảm độ nét thay vì để trang giật
    slow = dt > 0.036 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 14 && detail > 0.4) {
      slow = 0;
      detail *= 0.7;
      resize();
    }
    onFrame?.(dt);
    if (falling) {
      drop += dt / 0.85;
      if (drop >= 1) settle();
    }
    if (look.wearable) gl.uniform1f(uDrop, drop * drop * (3 - 2 * drop));
    const { x = 0, y = 0, push = 0 } = state.touch ?? {};
    gl.uniform3f(uTouch, x, y, push);
    gl.uniform1f(uT, time);
    gl.uniform4f(uS, state.l, state.r, state.lt, state.rt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(draw);
  };
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    visible = entry.isIntersecting;
    resize();
    if (visible) frame = requestAnimationFrame(draw);
  }, { rootMargin: "15% 0px" });
  const sized = new ResizeObserver(resize);
  resize();
  sized.observe(canvas);
  seen.observe(canvas);
  const destroy = () => {
    request++;
    cancelAnimationFrame(frame);
    seen.disconnect();
    sized.disconnect();
  };
  return { destroy, wear };
}

/** Khởi động khi khách cuộn gần tới, để trang mở nhanh. Hàm `start` có thể trả về hàm dọn dẹp. */
export function whenNear(el: Element, start: () => (() => void) | void) {
  let stop: (() => void) | void;
  const near = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    near.disconnect();
    stop = start();
  }, { rootMargin: "70% 0px" });
  near.observe(el);
  return () => {
    near.disconnect();
    stop?.();
  };
}

/** Chạy một hàm từ 0 đến 1 trong `ms`, không cần GSAP (dùng cho màn mở đầu, trước khi GSAP tải xong). */
export function glide(ms: number, step: (eased: number) => void) {
  let frame = 0;
  const from = performance.now();
  const run = (now: number) => {
    const p = Math.min(1, Math.max(0, (now - from) / ms));
    step(p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
    if (p < 1) frame = requestAnimationFrame(run);
  };
  frame = requestAnimationFrame(run);
  return () => cancelAnimationFrame(frame);
}
