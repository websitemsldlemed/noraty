/* =========================================================
   ✏️  كل الكلام هنا — عدّلي أي جملة بين علامتي التنصيص
   \n معناها سطر جديد
   ========================================================= */
const CONTENT = {
  openingTitle: "سنة جديدة، وبداية حكايات أجمل ✨",
  startButton: "ابدئي المفاجأة",

  messageTitle: "رسالة صغيرة",
  message:
    "قبل ما السنة الجديدة تبدأ، حبيت أقولك إني بقدّر وجودك جدًا.\n" +
    "إنتي من الناس اللي الكلام معاهم بيريّح، واللي الواحد بيبقى على طبيعته وهو معاهم.\n" +
    "شكرًا على كل مرة سمعتيني فيها، وكل ضحكة جت في وقتها.\n" +
    "وبتمنالك من قلبي سنة هادية وحلوة، تديكي من الفرحة قد ما بتديها للي حواليكي.",
  messageHint: "دوسي على الكلام لو عايزة يظهر كله",

  friendTitle: "الصحوبية الحلوة",
  friendHint: "لفّي الكلمات بصباعك، ودوسي على أي كلمة",
  friendQuote: "في ناس وجودها بيخلّي الأيام أحلى، وبيخلّي أبسط اللحظات ليها معنى مختلف.",
  // [الكلمة، الجملة اللي تظهر لما تتداس]
  words: [
    ["صداقة", "من الحاجات اللي بتكبر وتحلى مع الوقت"],
    ["ضحكة", "اللي بتيجي من غير سبب وتفضل فاكراها"],
    ["سند", "وجود حد تقدري تعتمدي عليه"],
    ["ثقة", "إنك تتكلمي وإنتي مطمّنة"],
    ["ذكريات حلوة", "تفاصيل صغيرة بتفضل معانا"],
    ["دعم", "كلمة «إنتي قدّها» في وقتها"],
    ["راحة", "قعدة من غير تكلّف"]
  ],

  wishesTitle: "أمنياتي ليكي في 2027",
  wishesHint: "دوسي على كل كارت",
  wishes: [
    "يا رب السنة دي تكون مليانة فرحة وراحة بال.",
    "كل حاجة نفسك فيها تبقى أقرب ليكي.",
    "تفضلي دايمًا بنفس روحك الحلوة.",
    "أيام جميلة وذكريات تستاهل تتعاش.",
    "سنة كلها نجاح وضحك وحاجات حلوة."
  ],

  letterTitle: "جواب ليكي",
  letterHint: "دوسي على الظرف",
  letterGreeting: "صاحبتي العزيزة،",
  letterBody:
    "مع أول سنة جديدة، حبيت أسيبلك كلمتين يفضلوا معاكي.\n" +
    "يمكن مش دايمًا بنقول الكلام ده، بس فرق كبير إن الواحد يبقى في حياته صاحبة جدعة وقلبها نضيف.\n" +
    "لو السنة دي جت بيوم تقيل، افتكري إنك مش لوحدك وأنا جنبك.\n" +
    "ولو جت بأيام حلوة، وده اللي بدعي بيه، يبقى نفرح بيها سوا.",
  letterSign: "من حد بيتمنالك كل خير 🤍",

  finaleTitle: "Happy New Year 2027 ✨",
  finaleText: "كل سنة وانتي طيبة، ويا رب تكون سنة أجمل من كل اللي فات، وتكون أيامك كلها فرحة ونجاح وراحة بال.",
  replayButton: "من الأول"
};

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = matchMedia("(max-width: 700px)").matches;
const G = window.gsap;

$$("[data-text]").forEach(el => (el.textContent = CONTENT[el.dataset.text]));

const pages = $$(".page");
let current = 0;
let busy = false;

/* ---------- تصغير المحتوى لو الشاشة قصيرة (بدل السكرول) ---------- */
function fit() {
  const page = pages[current];
  const box = $(".content", page);
  const style = getComputedStyle(page);
  const room = page.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  let scale = 1;
  box.style.setProperty("--fit", scale);
  while (box.offsetHeight > room && scale > 0.5) {
    scale -= 0.04;
    box.style.setProperty("--fit", scale);
  }
}

/* ---------- الانتقال بين الصفحات ---------- */
const dots = pages.map((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", "صفحة " + (i + 1));
  b.onclick = () => go(i);
  $("#dots").append(b);
  return b;
});

function markDots() {
  dots.forEach((d, i) => (i === current ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current")));
  $("#back").disabled = current === 0;
}

function enter(page) {
  if (!G || reduced) return;
  G.fromTo($$(".rise", page),
    { opacity: 0, y: 26, filter: "blur(8px)" },
    { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.16, ease: "power3.out", clearProps: "filter,transform" });
}

function go(i) {
  if (busy || i === current || i < 0 || i >= pages.length) return;
  busy = true;
  const from = pages[current];
  const forward = i > current;

  const swap = () => {
    leave(current);
    from.classList.remove("is-active");
    if (G) G.set(from, { clearProps: "opacity,transform,filter" });
    current = i;
    pages[i].classList.add("is-active");
    document.body.dataset.page = i;
    markDots();
    fit();
    sky.show(i, forward);
    arrive(i);
    enter(pages[i]);
    busy = false;
  };

  if (G && !reduced) {
    G.to(from, { opacity: 0, scale: forward ? 1.08 : 0.94, filter: "blur(10px)", duration: 0.55, ease: "power2.in", onComplete: swap });
  } else swap();
}

$("#next").onclick = () => go(current + 1);
$("#back").onclick = () => go(current - 1);
$("#start").onclick = () => go(1);
$("#replay").onclick = () => go(0);
addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") go(current + 1);
  if (e.key === "ArrowRight") go(current - 1);
});

function arrive(i) {
  if (i === 1) typeMessage();
  if (i === 2) { orbitOn = true; drawOrbit(); }
  if (i === 4) resetLetter();
}
function leave(i) {
  if (i === 1) clearInterval(typing);
  if (i === 2) orbitOn = false;
}

/* ---------- صفحة 2: الكتابة حرف حرف ---------- */
let typing;
let typedOnce = false;
function typeMessage() {
  clearInterval(typing);
  const out = $("#typed");
  const chars = Array.from(CONTENT.message);
  if (typedOnce || reduced) { out.textContent = CONTENT.message; return; }
  out.textContent = "";
  let n = 0;
  typing = setInterval(() => {
    out.textContent = chars.slice(0, ++n).join("");
    if (n >= chars.length) { clearInterval(typing); typedOnce = true; }
  }, 48);
}
$("#messageBox").onclick = () => {
  clearInterval(typing);
  typedOnce = true;
  $("#typed").textContent = CONTENT.message;
};

/* ---------- صفحة 3: الكلمات في مدار ثلاثي الأبعاد ---------- */
const orbit = $("#orbit");
const glows = ["#b794f6", "#f0b8d2", "#7ea6ff", "#e6c98f"];
let orbitOn = false, orbitFrame, spin = 0, tilt = -0.15, speed = 0.0035, drag = null;

const words = CONTENT.words.map(([text, note], i) => {
  const el = document.createElement("button");
  el.className = "word";
  el.textContent = text;
  el.style.setProperty("--glow", glows[i % glows.length]);
  el.onclick = () => ($("#wordNote").textContent = note);
  orbit.append(el);
  const y = 1 - (2 * (i + 0.5)) / CONTENT.words.length;   // توزيع على كرة
  return { el, y: y * 0.95, r: Math.sqrt(1 - y * y * 0.8), a: i * 2.4 };
});

function drawOrbit() {
  cancelAnimationFrame(orbitFrame);
  if (!orbitOn) return;
  if (!drag && !reduced) spin += speed;
  const rx = orbit.clientWidth * 0.36, ry = orbit.clientHeight * 0.4;
  words.forEach(w => {
    const x = Math.sin(w.a + spin) * w.r;
    const z = Math.cos(w.a + spin) * w.r;
    const y = w.y + z * tilt;
    const depth = (z + 1) / 2;
    w.el.style.transform = `translate(-50%,-50%) translate(${x * rx}px,${y * ry}px) scale(${0.65 + depth * 0.45})`;
    w.el.style.opacity = 0.35 + depth * 0.65;
    w.el.style.zIndex = Math.round(depth * 100);
  });
  sky.turn(spin);
  orbitFrame = requestAnimationFrame(drawOrbit);
}
orbit.addEventListener("pointerdown", e => (drag = { x: e.clientX, y: e.clientY }));
addEventListener("pointermove", e => {
  if (!drag) return;
  spin += (e.clientX - drag.x) * 0.008;
  tilt = Math.max(-0.35, Math.min(0.35, tilt + (e.clientY - drag.y) * 0.002));
  drag = { x: e.clientX, y: e.clientY };
});
addEventListener("pointerup", () => (drag = null));
addEventListener("pointercancel", () => (drag = null));

/* ---------- صفحة 4: الكروت ---------- */
CONTENT.wishes.forEach((wish, i) => {
  const card = document.createElement("button");
  card.className = "card rise";
  card.setAttribute("aria-label", "أمنية " + (i + 1));
  card.innerHTML = `<span class="card-in"><span class="face front">${i + 1}</span><span class="face back" aria-hidden="true"></span></span>`;
  $(".back", card).textContent = wish;
  card.onclick = () => {
    const open = card.classList.toggle("open");
    $(".back", card).setAttribute("aria-hidden", !open);
    open ? card.removeAttribute("aria-label") : card.setAttribute("aria-label", "أمنية " + (i + 1));
    sky.sparkle();
  };
  $("#cards").append(card);
});

/* ---------- صفحة 5: الظرف ---------- */
const envelope = $("#envelope"), letter = $("#letter"), envHint = $("#envHint");
let opening = false, letterTimeline;

function resetLetter() {
  if (letterTimeline) letterTimeline.kill();
  opening = false;
  letter.hidden = true;
  envelope.hidden = envHint.hidden = false;
  $(".letter-scene").classList.remove("opened");
  if (G) G.set([envelope, letter, ...$$("span", envelope)], { clearProps: "all" });
  fit();
}

function showLetter() {
  envelope.hidden = envHint.hidden = true;
  letter.hidden = false;
  $(".letter-scene").classList.add("opened");
  fit();
  if (G && !reduced) G.fromTo(letter, { opacity: 0, y: 60, scale: 0.85, rotationX: -25, transformPerspective: 900 },
    { opacity: 1, y: 0, scale: 1, rotationX: 0, duration: 1.3, ease: "power3.out" });
}

envelope.onclick = () => {
  if (opening) return;
  opening = true;
  sky.sparkle();
  if (!G || reduced) return showLetter();
  letterTimeline = G.timeline({ onComplete: showLetter })
    .to(".env-seal", { scale: 0, opacity: 0, duration: 0.35, ease: "back.in" })
    .to(".env-flap", { rotationX: 180, duration: 0.8, ease: "power2.inOut" })
    .set(".env-flap", { zIndex: 1 })
    .to(".env-paper", { yPercent: -68, duration: 0.9, ease: "power2.out" })
    .to(envelope, { opacity: 0, y: 40, duration: 0.5 }, "+=0.25");
};

/* ---------- السما: Three.js ---------- */
function makeSky() {
  const none = { show() {}, turn() {}, sparkle() {}, resize() {} };
  const T = window.THREE;
  if (!T) return none;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas: $("#sky"), alpha: true, antialias: false, powerPreference: "low-power" });
  } catch (e) { return none; }
  document.body.classList.add("webgl");
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 500);
  camera.position.z = 50;

  // نقطة مضيئة ناعمة
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const c = dot.getContext("2d");
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,.8)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  const tex = new T.CanvasTexture(dot);

  const material = (color, size, opacity = 1) => new T.PointsMaterial({
    color, size, opacity, map: tex, transparent: true, depthWrite: false, blending: T.AdditiveBlending });

  function cloud(count, color, size, w, h, d) {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * w;
      p[i * 3 + 1] = (Math.random() - 0.5) * h;
      p[i * 3 + 2] = (Math.random() - 0.5) * d;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(p, 3));
    return new T.Points(geo, material(color, size));
  }

  const k = mobile ? 0.6 : 1;
  const stars = [
    cloud(Math.round(700 * k), 0xc9cde3, 0.55, 190, 120, 70),
    cloud(Math.round(260 * k), 0xffffff, 0.95, 160, 100, 50),
    cloud(Math.round(90 * k), 0xe6c98f, 1.3, 130, 90, 40)
  ];
  stars.forEach(s => { s.position.z = -20; scene.add(s); });

  // عنصر مميز لكل صفحة
  const extras = [
    cloud(Math.round(130 * k), 0xb794f6, 0.9, 60, 50, 30),   // جزيئات البداية
    cloud(Math.round(45 * k), 0xf0b8d2, 3.4, 70, 70, 30),    // أنوار عايمة
    new T.Group(),                                           // كوكبة الصحوبية
    cloud(Math.round(120 * k), 0xc9a7ff, 1.1, 80, 60, 30),   // غبار بنفسجي
    cloud(Math.round(110 * k), 0xf4d9a0, 1.0, 60, 60, 20),   // ذرات دافية
    new T.Group()                                            // الألعاب النارية
  ];
  const web = new T.LineSegments(
    new T.WireframeGeometry(new T.IcosahedronGeometry(17, 1)),
    new T.LineBasicMaterial({ color: 0x7ea6ff, transparent: true, opacity: 0.16 }));
  extras[2].add(web, new T.Points(new T.IcosahedronGeometry(17, 1), material(0xc9cde3, 1.2)));
  extras.forEach((e, i) => { e.visible = i === 0; scene.add(e); });

  // الحركة لأعلى للأنوار والذرات
  function rise(points, speed, dt, t) {
    const a = points.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) {
      let y = a.getY(i) + speed * dt * (0.5 + (i % 5) / 5);
      if (y > 35) y = -35;
      a.setY(i, y);
      a.setX(i, a.getX(i) + Math.sin(t + i) * 0.006);
    }
    a.needsUpdate = true;
  }

  /* ----- الألعاب النارية ----- */
  const N = mobile ? 110 : 180;
  const colors = [0xf0b8d2, 0xe6c98f, 0xb794f6, 0x8fb4ff, 0xe8ecff];
  const bursts = Array.from({ length: 6 }, () => {
    const pts = cloud(N, 0xffffff, 1.1, 0, 0, 0);
    pts.visible = false;
    pts.frustumCulled = false;
    extras[5].add(pts);
    return { pts, v: new Float32Array(N * 3), age: 9 };
  });
  let nextBurst = 0, wait = 0;

  function explode(x, y, power = 1) {
    const b = bursts[nextBurst++ % bursts.length];
    const a = b.pts.geometry.attributes.position;
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2;
      const s = (11 + Math.random() * 3) * power, r = Math.sqrt(1 - u * u);
      a.setXYZ(i, x, y, -8);
      b.v.set([r * Math.cos(th) * s, r * Math.sin(th) * s, u * s], i * 3);
    }
    a.needsUpdate = true;
    b.pts.material.color.setHex(colors[Math.floor(Math.random() * colors.length)]);
    b.pts.visible = true;
    b.age = 0;
  }

  function updateBursts(dt) {
    const drag = Math.pow(0.22, dt);
    bursts.forEach(b => {
      if (!b.pts.visible) return;
      b.age += dt;
      const a = b.pts.geometry.attributes.position;
      for (let i = 0; i < N; i++) {
        const j = i * 3;
        b.v[j] *= drag; b.v[j + 1] = b.v[j + 1] * drag - 4 * dt; b.v[j + 2] *= drag;
        a.setXYZ(i, a.getX(i) + b.v[j] * dt, a.getY(i) + b.v[j + 1] * dt, a.getZ(i) + b.v[j + 2] * dt);
      }
      a.needsUpdate = true;
      b.pts.material.opacity = Math.max(0, 1 - b.age / 2.6);
      if (b.age > 2.6) b.pts.visible = false;
    });
  }

  /* ----- جزيئات بتكوّن 2027 ----- */
  function sampleDigits() {
    const cv = document.createElement("canvas");
    cv.width = 400; cv.height = 150;
    const x = cv.getContext("2d");
    x.font = "600 150px 'Cormorant Garamond', Georgia, serif";
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff";
    x.fillText("2027", 200, 80, 390);
    const data = x.getImageData(0, 0, 400, 150).data, out = [];
    const step = mobile ? 5 : 4;
    for (let py = 0; py < 150; py += step)
      for (let px = 0; px < 400; px += step)
        if (data[(py * 400 + px) * 4 + 3] > 128) out.push([(px - 200) / 400, (75 - py) / 400]);
    return out;
  }
  let digits = null, targets = [];

  function placeDigits() {
    const spot = $("#digitsSpot").getBoundingClientRect();
    const unit = (2 * 50 * Math.tan(Math.PI / 6)) / innerHeight; // وحدة لكل بكسل
    const width = Math.min(spot.width * 0.95, spot.height * 2.6) * unit;
    const cy = (innerHeight / 2 - (spot.top + spot.height / 2)) * unit;
    if (!digits) {
      targets = sampleDigits();
      digits = cloud(targets.length, 0xf7dfae, 1, 90, 70, 30);
      digits.frustumCulled = false;
      extras[5].add(digits);
    }
    digits.material.size = Math.max(0.35, width / 55);
    digits.userData = { width, cy };
  }

  function updateDigits(dt, t) {
    if (!digits) return;
    const a = digits.geometry.attributes.position;
    const { width, cy } = digits.userData;
    const ease = reduced ? 1 : Math.min(1, dt * 1.8);
    targets.forEach(([x, y], i) => {
      const tx = x * width + Math.sin(t * 1.6 + i) * 0.08;
      const ty = y * width + cy + Math.cos(t * 1.3 + i) * 0.08;
      a.setXYZ(i, a.getX(i) + (tx - a.getX(i)) * ease, a.getY(i) + (ty - a.getY(i)) * ease, a.getZ(i) * (1 - ease));
    });
    a.needsUpdate = true;
  }

  function scatter() {
    if (!digits) return;
    const a = digits.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) a.setXYZ(i, (Math.random() - 0.5) * 90, (Math.random() - 0.5) * 70, (Math.random() - 0.5) * 30);
  }

  /* ----- الحلقة الرئيسية ----- */
  let page = 0, last = performance.now(), px = 0, py = 0, turn = 0;
  addEventListener("pointermove", e => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; });

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05), t = now / 1000;
    last = now;
    if (!reduced) {
      stars.forEach((s, i) => {
        s.rotation.z += dt * 0.004 * (i + 1);
        s.material.opacity = 0.75 + Math.sin(t * (0.7 + i * 0.5) + i * 2) * 0.25;
      });
      if (page === 0) { extras[0].rotation.y += dt * 0.06; rise(extras[0], 0.8, dt, t); }
      if (page === 1) rise(extras[1], 2.2, dt, t);
      if (page === 2) { extras[2].rotation.y = turn; extras[2].rotation.x = Math.sin(t * 0.2) * 0.25; }
      if (page === 3) rise(extras[3], 1.2, dt, t);
      if (page === 4) rise(extras[4], 1.6, dt, t);
    }
    if (page === 5) {
      wait -= dt;
      if (wait <= 0 && !reduced) {
        const h = 26, w = h * camera.aspect;
        explode((Math.random() - 0.5) * w * 1.7, Math.random() * h - 2, 0.9 + Math.random() * 0.4);
        wait = 0.6 + Math.random() * 0.7;
      }
      updateBursts(dt);
      updateDigits(dt, t);
    }
    camera.position.x += (px * 3 - camera.position.x) * 0.03;
    camera.position.y += (-py * 2 - camera.position.y) * 0.03;
    if (page === 5) camera.position.set(0, 0, camera.position.z);
    renderer.render(scene, camera);
  }

  const api = {
    resize() {
      renderer.setSize(innerWidth, innerHeight, false);
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      if (page === 5) placeDigits();
    },
    show(i, forward) {
      page = i;
      extras.forEach((e, j) => (e.visible = j === i));
      if (G && !reduced) G.fromTo(camera.position, { z: forward ? 68 : 36 }, { z: 50, duration: 1.8, ease: "power3.out" });
      if (i === 5) {
        bursts.forEach(b => (b.pts.visible = false));
        wait = 0.8;
        placeDigits();
        scatter();
      }
    },
    turn(v) { turn = v; },
    sparkle() {
      // لمعة صغيرة لما تتفتح أمنية أو الظرف
      if (reduced) return;
      const m = stars[2].material;
      if (G) G.fromTo(m, { size: 2.8 }, { size: 1.3, duration: 1.2 });
    }
  };
  api.resize();
  requestAnimationFrame(frame);
  return api;
}

const sky = makeSky();

addEventListener("resize", () => { fit(); sky.resize(); });
markDots();
fit();
enter(pages[0]);
if (document.fonts) document.fonts.ready.then(() => { fit(); sky.resize(); });
