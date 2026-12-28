// Кнопки листа та малювання на Canvas
const $ = (id) => document.getElementById(id),
  c = $("art").getContext("2d"),
  f = $("flakes").getContext("2d");
$("open").onclick = () => $("letter").showModal();
$("close").onclick = () => $("letter").close();
$("letter").onclick = (e) => {
  if (
    e.target === $("letter") &&
    e.target.getBoundingClientRect().top > e.clientY
  )
    e.target.close();
};
let w,
  h,
  seed,
  stars = [],
  moving = !matchMedia("(prefers-reduced-motion: reduce)").matches;
function rand() {
  return (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function fill(color) {
  c.fillStyle = color;
  c.fill();
}
function dot(x, y, r, color) {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  fill(color);
}
function shape(d, col) {
  c.fillStyle = col;
  c.fill(new Path2D(d));
}
function tree(x, y, s, col, snow) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = col;
  c.fillRect(-0.013, -0.85, 0.026, 0.88);
  for (let i = 0; i < 15; i++) {
    let a = 0.024 + i * 0.012,
      b = -1 + i * 0.055;
    for (let k of [-1, 1]) {
      c.save();
      c.scale(k, 1);
      let edge = a * (0.72 + rand() * 0.55);
      c.beginPath();
      c.moveTo(-0.01, b);
      for (let j = 1; j <= 12; j++) {
        let t = j / 12;
        c.lineTo(t * edge, b + t * 0.125 + 0.03 * rand());
        c.lineTo(t * edge * 0.82, b + t * 0.125 + 0.035);
      }
      c.lineTo(-0.01, b + 0.16);
      fill(col);
      c.beginPath();
      c.moveTo(0, b);
      c.quadraticCurveTo(edge * 0.7, b + 0.107, edge, b + 0.133);
      c.quadraticCurveTo(edge * 0.43, b + 0.124, 0, b + 0.061);
      fill(snow);
      c.restore();
    }
  }
  c.restore();
}
// Статичний пейзаж і котики на першому canvas
function draw() {
  seed = 52;
  w = innerWidth;
  h = innerHeight;
  for (let ctx of [c, f]) {
    let d = Math.min(devicePixelRatio, 2);
    ctx.canvas.width = w * d;
    ctx.canvas.height = h * d;
    ctx.scale(d, d);
  }
  let sky = c.createLinearGradient(0, 0, 0, h);
  ["#9996ce", "#d9b6df", "#ffc9ce", "#ffdfc0", "#c3afd6", "#766b9a"].forEach(
    (v, i) => sky.addColorStop(i * 0.2, v),
  );
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 200; i++) {
    let x = rand() * w,
      y = rand() * h * 0.6;
    dot(x, y, rand() * 1.5, "#fff9");
    if (i % 9 == 0) {
      c.save();
      c.translate(x, y);
      shape("M0 -7 Q1 0 5 0 Q0 1 0 7 Q-1 0 -5 0 Q0 -1 0 -7", "#fffbde");
      c.restore();
    }
  }
  c.save();
  c.translate(w * 0.17, h * 0.155);
  c.rotate(0.35);
  let s = Math.min(w / 900, h / 760);
  c.scale(s, s);
  c.shadowBlur = 25;
  c.shadowColor = "#fff4cb";
  shape("M0 -34 A34 34 0 1 0 34 0 A29 29 0 0 1 0 -34", "#fff4ca");
  c.restore();
  for (let i = 0; i < 3; i++) {
    let col = ["#b899c0", "#907eaa", "#605780"][i],
      base = (x) =>
        h *
        (0.69 +
          i * 0.069 -
          0.14 * Math.pow(Math.abs((2 * x) / w - 1), 1.3) +
          Math.sin((x / w) * 15 + i * 4) * 0.023 +
          Math.cos((x / w) * 31 + i) * 0.008);
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x < w + 4; x += 3) c.lineTo(x, base(x) + rand() * 3);
    c.lineTo(w + 4, h);
    fill(col);
    for (let x = 0; x < w; x += 3)
      tree(
        x,
        base(x) + 5,
        h * (0.013 + 0.018 * i) * (0.5 + rand()),
        col,
        "#fff1",
      );
  }
  for (let i = 0; i < 180; i++) {
    let x = rand() * w,
      y = h * (0.77 + rand() * 0.07);
    dot(x, y, rand() * 2, "#ffdfa6");
  }
  for (let k of [1, -1])
    for (let i = 0; i < 10; i++) {
      let x = w * (0.24 - i * 0.027);
      tree(
        k == 1 ? x : w - x,
        h * (0.91 + 0.03 * rand()),
        h * (0.13 + i * 0.045) * (0.72 + rand() * 0.4),
        "#393457",
        "#786d98",
      );
    }
  let g = c.createLinearGradient(0, h * 0.82, 0, h);
  g.addColorStop(0, "#ffdee0");
  g.addColorStop(1, "#a59dce");
  shape(
    "M0 " +
      h * 0.92 +
      " Q " +
      w * 0.5 +
      " " +
      h * 0.71 +
      " " +
      w +
      " " +
      h * 0.92 +
      "V" +
      h +
      "H0Z",
    g,
  );
  for (let i = 0; i < 400; i++)
    dot(rand() * w, h * (0.89 + rand() * 0.11), rand() * 2, "#fff5");
  c.save();
  c.translate(w / 2, h * 0.867);
  s = Math.min(h / 830, w / 410);
  c.scale(s, s);
  c.beginPath();
  c.ellipse(0, 3, 142, 12, 0, 0, 7);
  fill("#64558444");
  for (let k of [1, -1]) {
    c.save();
    c.scale(k, k);
    if (k < 0) c.scale(0.9, -0.9);
    let fur = k > 0 ? "#322c49" : "#fff4dc";
    c.lineCap = "round";
    c.strokeStyle = fur;
    c.lineWidth = 15;
    c.stroke(new Path2D("M-56 -15 C-70 9 -144 13 -132 -14 Q-127 -25 -117 -19"));
    shape(
      "M-78 -3 Q-101 -17 -78 -64 L-64 -102 Q-100 -113 -83 -142 L-82 -169 Q-80 -175 -59 -153 Q-45 -157 -32 -151 L-9 -165 L-10 -137 Q4 -106 -27 -97 Q7 -43 1 -9 Q-1 3 -78 -3",
      fur,
    );
    shape(
      "M-73 -101 Q-38 -88 -19 -104 L-14 -88 Q-38 -73 -79 -86Z",
      k > 0 ? "#db4865" : "#b73b5c",
    );
    if (k === 1)
      shape(
        "M-63 -92 Q-94 -72 -110 -88 T-150 -87 L-147 -73 Q-135 -87 -113 -69 T-57 -84",
        "#d94260",
      );
    c.restore();
  }
  shape("M0 -185 C-36 -206 -9 -224 0 -207 C12 -226 34 -206 0 -185", "#c13756");
  c.restore();
  stars = Array.from({ length: Math.floor(w / 8) + 40 }, () => [
    rand() * w,
    rand() * h,
    rand() * 2.2 + 0.6,
  ]);
}
// Сніг на окремому прозорому шарі
function animate(t) {
  f.clearRect(0, 0, w, h);
  f.fillStyle = "#fffB";
  for (let [x, y, r] of stars) {
    let b = (y + t * 0.013 * r) % h,
      a = x + Math.sin(t * 0.0005 + y) * 14;
    if (Math.abs(a - w / 2) < w * 0.32 && b < h * 0.56) continue;
    f.beginPath();
    f.arc(a, b, r, 0, 7);
    f.fill();
  }
  if (moving) requestAnimationFrame(animate);
}
function toggle() {
  $("snow").setAttribute("aria-pressed", moving);
  $("snow").style.opacity = moving ? 1 : 0.55;
  if (moving) requestAnimationFrame(animate);
  else f.clearRect(0, 0, w, h);
}
$("snow").onclick = () => {
  moving = !moving;
  toggle();
};
onresize = draw;
draw();
toggle();

// Фотографії у порядку перегляду. Число відповідає назві файлу в photos.
const shots = [
  [1, "Поцілунок на сонці"],
  [11, "Удвох під літнім небом"],
  [7, "Разом серед осінніх дерев"],
  [8, "Погляд біля води"],
  [5, "Ліза з тістом над жовтою мискою"],
  [6, "Наші кумедні гримаси"],
  [9, "Відеодзвінок із Лізою"],
  [2, "Удвох перед дзеркалом"],
  [3, "Щока до щоки"],
  [4, "Поцілунок у щоку"],
  [10, "Обійми"],
];
let current = 0,
  startX,
  startY;
const viewer = $("viewer"),
  pic = $("picture"),
  frame = $("frame");
function showShot(step) {
  current = (current + step + shots.length) % shots.length;
  const [id, alt] = shots[current];
  pic.classList.toggle("side", id === 9);
  pic.src = "photos/" + id + (id === 7 ? ".jpg" : ".webp");
  pic.alt = alt;
  $("count").textContent = current + 1 + " з " + shots.length;
}
$("album").onclick = () => {
  showShot(0);
  viewer.showModal();
};
$("dismiss").onclick = () => viewer.close();
$("next").onclick = () => showShot(1);
$("prev").onclick = () => showShot(-1);
viewer.onkeydown = (e) => {
  if (e.key === "ArrowLeft") showShot(-1);
  if (e.key === "ArrowRight") showShot(1);
};
frame.onpointerdown = (e) => {
  startX = e.clientX;
  startY = e.clientY;
  frame.setPointerCapture(e.pointerId);
};
frame.onpointerup = (e) => {
  let dx = e.clientX - startX;
  if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(e.clientY - startY))
    showShot(dx < 0 ? 1 : -1);
};
