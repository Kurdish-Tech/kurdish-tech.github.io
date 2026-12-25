// No dependencies. Three things: the sun on the home page, the dictionary search, and the project list.
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rtl = root.dir === "rtl";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Header: clear over the night sky, solid once the page underneath is text ────────────────
  const top = $(".top");
  const sky = $(".stage") || $(".dawn");
  const solid = () => top.classList.toggle("solid", !sky || sky.getBoundingClientRect().bottom < top.offsetHeight);
  addEventListener("scroll", solid, { passive: true });
  solid();
  const menu = $(".menu");
  $$(".sheet a").forEach((a) => a.addEventListener("click", () => (menu.open = false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      $("summary", menu).focus();
    }
  });

  // Rays below the horizon only move while they are on screen.
  const seen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("run", e.isIntersecting)));
  $$(".horizon").forEach((el) => seen.observe(el));

  if ($(".stage")) sun();
  if ($(".dict")) dictionary();
  if ($(".made")) projects();

  // ── The sun ─────────────────────────────────────────────────────────────────────────────────
  // It says real words, and on scroll it rises until night is day while its 21 rays become the chart.
  function sun() {
    const N = 21, TAU = Math.PI * 2;
    const INK = [20, 23, 31], GOLD = [242, 179, 61], RED = [215, 55, 47], DAY = [251, 251, 252];
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const seg = (p, a, b) => clamp((p - a) / (b - a));
    const mix = (a, b, x) => a + (b - a) * x;
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const out = (x) => 1 - Math.pow(1 - x, 4);
    const rgb = (a, b, x) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], x))).join()})`;
    const turn = (a, b, x) => {
      let d = (b - a) % TAU;
      if (d > Math.PI) d -= TAU;
      if (d < -Math.PI) d += TAU;
      return a + d * x;
    };

    const stage = $(".stage"), pin = $(".pin"), canvas = $("canvas", pin), cx = canvas.getContext("2d");
    const hero = $(".hero"), say = $(".say"), words = $(".words"), tok = $(".tok"), cut = $(".cut"), labels = $$(".lab");
    const values = labels.filter((l) => l.classList.contains("v")).map((l) => +l.dataset.v);
    // 100svh: what is really visible on a phone while the address bar is showing.
    const probe = Object.assign(document.createElement("i"), { ariaHidden: "true" });
    probe.style.cssText = "position:absolute;visibility:hidden;width:0;height:100vh;height:100svh";
    pin.append(probe);

    let W = 0, CH = 0, H = 0, D = 1, at, chart, night, ring = [], force = true;

    function size() {
      W = pin.clientWidth;
      CH = pin.clientHeight;
      H = Math.min(CH, probe.offsetHeight || CH);
      D = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * D);
      canvas.height = Math.round(CH * D);
      const narrow = W <= 860, m = rtl ? -1 : 1, bar = top.offsetHeight;

      // The sun takes whatever room the text leaves, on any phone and in any language.
      let s, x, y, chips = true;
      if (narrow) {
        const room = hero.offsetTop - bar - 14;
        const wide = W / 322;
        s = Math.min(wide, room / 274, 2.3);
        chips = room - 274 * s > 58;
        if (!chips && room - 274 * s * 0.93 > 58) { s *= 0.93; chips = true; }
        x = W / 2;
        y = bar + 4 + (room - (chips ? 56 : 0)) / 2;
        words.style.top = `${y + 140 * s + 6}px`;
      } else {
        s = Math.min(H / 352, W / 545);
        x = W / 2 + m * W * 0.225;
        y = H * 0.5;
        words.style.top = "";
      }
      words.hidden = !chips;
      at = { x, y, s };
      pin.style.setProperty("--d", `${104 * s}px`);

      // The chart: one ray per started token.
      const pad = clamp(W * 0.05, 20, 80);
      let k = 1, first, bh, name, rg, gg, gh, start, u;
      if (narrow) {
        cut.hidden = false;
        let room = H - tok.offsetTop - tok.offsetHeight - 34;
        if (room < 330) {
          cut.hidden = true;
          room = H - tok.offsetTop - tok.offsetHeight - 34;
        }
        k = clamp(room / 384, 0.6, 1.3);
        name = Math.max(15, 20 * k);
        rg = 47 * k;
        bh = Math.max(7, rg - name - 7 * k);
        gh = 34 * k;
        gg = 22 * k;
        start = pad;
        u = (W - 2 * pad - 54) / 6.94;
        first = tok.offsetTop + tok.offsetHeight + 18 + Math.max(0, (room - 384 * k) / 2);
      } else {
        cut.hidden = false;
        const wide = W * 0.46 - 20;
        name = 22;
        bh = clamp(H * 0.044, 22, 40);
        rg = bh + 34;
        gh = 58;
        gg = 46;
        start = W - pad - wide - 70;
        u = wide / 6.94;
        first = (H - (6 * rg + gg + 2 * 44)) / 2 + 14;
      }
      pin.style.setProperty("--k", narrow ? k.toFixed(3) : 1);
      const X = (d) => (rtl ? W - d : d);
      const rays = [], spots = [];
      let yy = first;
      for (let g = 0; g < 2; g++) {
        spots.push({ x: X(start), y: yy, k: "g" });
        yy += gh;
        for (let i = 0; i < 3; i++) {
          const v = values[g * 3 + i], by = yy + name;
          spots.push({ x: X(start), y: yy, k: "n" });
          for (let j = 0; j < Math.ceil(v); j++) rays.push({ x: X(start + j * u), y: by + bh / 2, len: Math.max(3, Math.min(1, v - j) * u - (narrow ? 4 : 5)), us: i === 2 });
          spots.push({ x: X(start + v * u + (narrow ? 8 : 14)), y: by + bh / 2, k: "v", v });
          yy += rg;
        }
        yy += gg;
      }
      spots.push({ x: X(W - pad), y: first + (narrow ? 4 * k : 8), k: "u" });
      chart = { rays, spots, bh };

      night = cx.createRadialGradient(x, y, 60 * s, x, y, Math.max(W, CH) * 0.8);
      night.addColorStop(0, "#2a3040");
      night.addColorStop(0.45, "#181c26");
      night.addColorStop(1, "#0f1219");

      const fs = (narrow ? 10.5 : 9) * s, R = 128 * s;
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.font = `600 ${fs}px Beiruti`;
      const list = canvas.dataset.ring.split(" ");
      const wide = list.map((w) => cx.measureText(w).width + fs * 1.15);
      const fit = (TAU * R) / wide.reduce((a, b) => a + b, 0);
      let a = 0;
      ring = list.map((w, i) => {
        const half = (wide[i] * fit) / R / 2, mid = a + half;
        a = mid + half;
        return { w, a: mid };
      });
      ring.fs = fs;
      ring.R = R;
      force = true;
    }
    // The address bar sliding away on a phone also fires resize; only a real change counts.
    addEventListener("resize", () => {
      if (pin.clientWidth !== W || pin.clientHeight !== CH) size();
    });
    size();
    document.fonts?.load("600 20px Beiruti", "aşئڵ").then(size);
    document.fonts?.ready.then(size);

    // Sound. The rays follow the recording itself.
    let audio, analyser, freq, source, current = 0, heard = false, level = 0, punch = 0, lastEcho = 0, echoes = [];
    const sent = {}, bytes = (src) => (sent[src] ??= fetch(src).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).catch((e) => { delete sent[src]; throw e; }));
    const loaded = {}, bands = new Float32Array(N), chips = $$("button", words);
    const show = (i) => {
      current = i;
      heard = false;
      $("b", say).textContent = chips[i].textContent;
      $("i", say).textContent = chips[i].dataset.ar;
      say.setAttribute("aria-label", `${say.dataset.label}: ${chips[i].textContent}`);
      chips.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    };
    async function speak(i) {
      show(i);
      heard = true;
      punch = calm ? 0 : 1;
      try {
        if (!audio) {
          audio = new (window.AudioContext || window.webkitAudioContext)();
          analyser = audio.createAnalyser();
          analyser.fftSize = 1024;
          analyser.smoothingTimeConstant = 0.62;
          analyser.connect(audio.destination);
          freq = new Uint8Array(analyser.frequencyBinCount);
        }
        audio.resume();
        const src = chips[i].dataset.src;
        loaded[src] ??= await audio.decodeAudioData((await bytes(src)).slice(0));
        source?.stop();
        source = audio.createBufferSource();
        source.buffer = loaded[src];
        source.connect(analyser);
        source.start();
      } catch {
        /* No sound on this device: the word is still shown. */
      }
    }
    // Seven files, 30 KB together: ready before the first press.
    addEventListener("load", () => setTimeout(() => chips.forEach((b) => bytes(b.dataset.src).catch(() => {})), 600));
    // Pressing the sun says the word; pressing again moves on to the next one.
    say.addEventListener("click", () => speak(heard ? (current + 1) % chips.length : current));
    chips.forEach((b, i) => b.addEventListener("click", () => speak(i)));

    function listen(now) {
      let sum = 0;
      if (analyser) {
        analyser.getByteFrequencyData(freq);
        const hz = audio.sampleRate / 1024;
        for (let i = 0; i < N; i++) {
          const lo = 140 * Math.pow(38, Math.min(i, N - i) / 10.5);
          let most = 0;
          for (let b = Math.floor(lo / hz); b <= (lo * 1.5) / hz; b++) most = Math.max(most, freq[b] || 0);
          bands[i] = Math.max(Math.pow(most / 255, 1.7), bands[i] * 0.86);
          sum += bands[i];
        }
      }
      level = mix(level, sum / N, 0.3);
      if (!calm && level > 0.13 && now - lastEcho > 150) {
        echoes.push({ t: now, a: Math.min(1, level * 2.6) });
        lastEcho = now;
      }
      echoes = echoes.filter((e) => now - e.t < 1100);
    }

    let mx = -1, my = -1, near = 0;
    addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") [mx, my] = [e.clientX, e.clientY];
    }, { passive: true });

    const t0 = performance.now();
    let last = -1, running = false;
    new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting;
      if (running && !was) requestAnimationFrame(frame);
    }).observe(stage);
    function frame(now) {
      if (!running) return;
      const raw = clamp(-stage.getBoundingClientRect().top / (stage.offsetHeight - CH));
      const p = calm ? (raw < 0.25 ? 0 : 1) : raw;
      // Once the chart has settled there is nothing left to redraw.
      if (force || p < 0.62 || p !== last) draw(now, p);
      last = p;
      force = false;
      requestAnimationFrame(frame);
    }

    function draw(now, p) {
      listen(now);
      const T = (now - t0) / 1000, intro = calm ? 1 : clamp(T / 1.5);
      const { x: sx, y: sy, s } = at;
      punch *= 0.9;
      const beat = 1 + punch * 0.05 + level * 0.16;
      cx.setTransform(D, 0, 0, D, 0, 0);
      cx.globalAlpha = 1;
      cx.fillStyle = night;
      cx.fillRect(0, 0, W, CH);

      // The two arcs of the logo, and the waves that leave them.
      const arcs = (r, w, a) => {
        const h = 0.872 * out(clamp(intro * 1.5 - 0.35));
        if (h <= 0 || a <= 0) return;
        cx.globalAlpha = a;
        cx.lineWidth = w;
        cx.strokeStyle = "#d7372f";
        cx.lineCap = "round";
        for (const q of [0, Math.PI]) {
          cx.beginPath();
          cx.arc(sx, sy, r, q - h, q + h);
          cx.stroke();
        }
        cx.globalAlpha = 1;
      };
      const off = ease(seg(p, 0.05, 0.3));
      if (!calm && off < 1)
        for (let i = 0; i < 4; i++) {
          const k = (T * 0.08 + i / 4) % 1;
          arcs((160 + k * 150) * s, 1.6 * s * (1 - k) + 0.4, (1 - k) * (1 - k) * 0.5 * clamp(k * 8) * (1 - off) * clamp(intro * 3 - 2));
        }
      for (const e of echoes) {
        const k = (now - e.t) / 1100;
        arcs((152 + out(k) * 92) * s, 16 * s * (1 - k) * 0.8, (1 - k) * e.a * 0.75 * (1 - off));
      }
      if (off < 1) arcs((152 + (calm ? 0 : Math.sin(T * 1.5) * 2.4) + level * 10 + off * 170) * s, 16 * s, 1 - off * 0.6);

      // Dictionary words between the rays and the arcs.
      const shown = (1 - seg(p, 0.03, 0.14)) * clamp(intro * 3 - 2) * (1 - 0.8 * clamp(level * 4));
      if (shown > 0) {
        cx.font = `600 ${ring.fs}px Beiruti`;
        cx.fillStyle = "#fff";
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        const spin = calm ? 0 : -T * 0.022;
        for (const { w, a: a0 } of ring) {
          const a = a0 + spin;
          cx.save();
          cx.translate(sx + Math.cos(a) * ring.R, sy + Math.sin(a) * ring.R);
          cx.rotate(a + Math.PI / 2 + (Math.sin(a) > 0 ? Math.PI : 0));
          cx.globalAlpha = shown * (0.45 + 0.4 * Math.abs(Math.sin(a)));
          cx.fillText(w, 0, 0);
          cx.restore();
        }
        cx.globalAlpha = 1;
      }

      // The disc rises until it fills the page.
      const grow = ease(seg(p, 0.07, 0.42));
      const far = Math.hypot(Math.max(sx, W - sx), Math.max(sy, CH - sy)) * 1.03;
      const disc = mix(52 * s * out(clamp(intro * 1.7)) * beat, far, grow * grow);
      cx.fillStyle = rgb(GOLD, DAY, ease(seg(p, 0.1, 0.36)));
      cx.beginPath();
      cx.arc(sx, sy, disc, 0, TAU);
      cx.fill();

      // The 21 rays.
      near = mix(near, mx >= 0 && Math.hypot(mx - sx, my - sy) < 240 * s ? 1 : 0, 0.08);
      const pa = Math.atan2(my - sy, mx - sx), spin = calm ? 0 : T * 0.03;
      for (let i = 0; i < N; i++) {
        const u = chart.rays[i], a = -Math.PI / 2 + (i / N) * TAU + spin;
        const wave = calm ? 0 : 0.1 * Math.sin(T * 1.9 - (i * TAU * 3) / N) + 0.05 * Math.sin(T * 2.7 + i * 1.3);
        const d = Math.abs(((((a - pa) % TAU) + TAU + Math.PI) % TAU) - Math.PI);
        const born = out(clamp(intro * 2.1 - 0.55 - i * 0.028));
        const L = 48 * s * born * (1 + wave + bands[i] * 1.05 + near * 0.6 * Math.exp(-d * d * 7));
        const q = ease(seg(p, 0.12 + i * 0.0065, 0.4 + i * 0.0065)), flow = 1 + Math.sin(q * Math.PI) * 1.1, R = 64 * s * beat * flow;
        const len = mix(L, u.len, q), base = mix(5.74 * s * Math.min(1, born * 2), chart.bh / 2, q), tip = mix(0, chart.bh / 2, q * q);
        if (len < 0.5) continue;
        cx.save();
        cx.translate(mix(sx + Math.cos(a) * R, u.x, q), mix(sy + Math.sin(a) * R, u.y, q));
        cx.rotate(turn(a, rtl ? Math.PI : 0, q));
        cx.fillStyle = u.us || q < 0.42 ? rgb(GOLD, RED, seg(q, 0.1, 0.42)) : rgb(RED, INK, seg(q, 0.42, 0.72));
        cx.beginPath();
        cx.moveTo(0, -base);
        cx.lineTo(len, -tip);
        cx.lineTo(len, tip);
        cx.lineTo(0, base);
        cx.fill();
        cx.restore();
      }

      // Text follows the same scroll.
      const layer = (el, o, dy) => {
        el.style.opacity = o;
        el.style.visibility = o > 0 ? "visible" : "hidden";
        if (dy !== undefined) el.style.transform = `translateY(${dy}px)`;
      };
      const h = seg(p, 0.03, 0.13), c = ease(seg(p, 0.4, 0.54));
      layer(hero, 1 - h, -h * 50);
      layer(words, (1 - h) * clamp(intro * 3 - 2));
      layer(say, clamp(intro * 3 - 1.4) * (1 - seg(p, 0.04, 0.11)));
      say.style.transform = `translate(${sx - 52 * s}px,${sy - 52 * s}px) scale(${beat})`;
      layer(tok, c, (1 - c) * 40);
      for (const el of top.children) {
        const b = el.getBoundingClientRect();
        el.classList.toggle("day", p > 0.05 && Math.hypot(b.left + b.width / 2 - sx, b.top + b.height / 2 - sy) < disc);
      }
      labels.forEach((el, i) => {
        const l = chart.spots[i], k = ease(seg(p, 0.42 + i * 0.006, 0.52 + i * 0.006));
        el.style.opacity = k;
        el.style.transform = `translate(${l.x}px,${l.y + (1 - k) * 14}px) translate(${(l.k === "u") !== rtl ? "-100%" : "0"},${l.k === "v" ? "-50%" : "0"})`;
        if (l.k === "v") {
          const n = (l.v * k).toFixed(2);
          if (el.textContent !== n) el.textContent = n;
        }
      });
    }
  }

  // ── Dictionary ──────────────────────────────────────────────────────────────────────────────
  // Nothing moves until someone types. The list is Ferheng's own entries (scripts/make-words.mjs).
  function dictionary() {
    const box = $(".dict"), form = $(".find"), input = $("input", form), clear = $(".clear"), trio = $(".trio"), found = $(".found");
    const names = JSON.parse(box.dataset.names), home = box.dataset.ferheng, CODE = { ku: "ku", sor: "ckb", zza: "diq" };
    // Typed with or without the Kurdish letters, or in Arabic with or without its marks.
    const plain = (s) => s.normalize("NFC").toLocaleLowerCase("en").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/\u064A|\u0649/g, "ی").replace(/\u0643/g, "ک").trim();
    const fold = (s) => plain(s).replace(/[îı]/g, "i").replace(/ê/g, "e").replace(/û/g, "u").replace(/ş/g, "s").replace(/ç/g, "c");
    // Never offered while someone is still typing; the full word still finds them.
    const RUDE = /ضرط|قضیب|مهبل|عاهر|دعار|داعر|شرج|غائط|لواط|قحب|شهوة|شهوان|نکح|ثدی|بظر|طیز|تغوط|استمناء|اغتصاب|(^|[ (])(ال)?(فساء|خصی|خصیة|مخصی|جماع|فرج|زانی|زانیة|زنا|زناء|زنی|براز|بول|تبول|جنسی|نشوة جنسیة|حلمة|عانة|ایلاج|منی|قواد|دیوث|زب|خراء|شاذ|ناک|ناکح)($|[ )])|^(kîr|quz|kus|kuz|qûn|qûnder|qûnfiroş|kulêmek|anûs|zotik|gan|tir+|fis|gû|mîz)$/;
    let index, turn = 0;
    const load = () =>
      (index ??= fetch(box.dataset.index)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((data) => {
          const all = [];
          for (const d in data)
            for (const [w, ...means] of data[d]) all.push({ d, w, means, p: plain(w), f: fold(w), a: means.map(plain), n: all.length, rude: [w, ...means].some((x) => RUDE.test(plain(x))) });
          return all;
        })
        .catch(() => {
          index = null;
          return [];
        }));
    const el = (tag, props, ...kids) => {
      const n = Object.assign(document.createElement(tag), props);
      n.append(...kids);
      return n;
    };
    const means = (o) => {
      const ar = /[\u0600-\u06ff]/.test(o.means[0]);
      return el("i", { lang: ar ? "ar" : "ku", dir: ar ? "rtl" : "ltr" }, o.means.slice(0, 2).join(ar ? "، " : ", "));
    };
    const row = (o) => {
      const a = el("a", { href: `${home}#/w/${o.d}/${encodeURIComponent(o.w)}` });
      a.append(el("b", { lang: CODE[o.d] }, el("bdi", {}, o.w)), means(o), el("small", {}, names[o.d]));
      return a;
    };
    async function search() {
      input.dir = input.value ? "auto" : "";
      const mine = ++turn, q = plain(input.value), f = fold(input.value);
      clear.hidden = !input.value;
      if (!q) {
        form.classList.remove("busy");
        found.hidden = true;
        trio.classList.remove("away");
        return;
      }
      form.classList.add("busy");
      const all = await load();
      if (mine !== turn) return;
      form.classList.remove("busy");
      const rank = (o) => (o.p === q ? 0 : o.f === f ? 1 : o.a.includes(q) ? 2 : o.rude ? 9 : o.p.startsWith(q) ? 3 : o.f.startsWith(f) ? 4 : o.a.some((x) => x.startsWith(q)) ? 5 : 9);
      const hits = all.map((o) => [rank(o), o]).filter(([r]) => r < 9).map(([r, o]) => [r + (r === 2 ? o.n / 1e6 : Math.min(0.9, o.w.length / 60)), o]).sort((a, b) => a[0] - b[0]).slice(0, 7);
      const look = el("a", { href: `${home}#/w/${/[\u0600-\u06ff]/.test(q) ? "sor" : "ku"}/${encodeURIComponent(input.value.trim())}`, className: "look" }, `${found.dataset.missing}: `, el("bdi", {}, input.value.trim()));
      found.replaceChildren(...(hits.length ? hits.map(([, o]) => row(o)) : [look]));
      found.hidden = false;
      trio.classList.add("away");
    }
    // Fetched as the dictionary comes near, so the first answer does not have to wait for it.
    if (!navigator.connection?.saveData)
      new IntersectionObserver(([e], io) => e.isIntersecting && (load(), io.disconnect()), { rootMargin: "1600px" }).observe(box);
    input.addEventListener("focus", () => {
      load();
      // On a phone the keyboard covers half the screen: bring the field up so the answers stay visible.
      if (matchMedia("(max-width: 860px)").matches) setTimeout(() => form.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }), 250);
    });
    input.addEventListener("input", search);
    const reset = () => {
      input.value = "";
      search();
      input.focus();
    };
    clear.addEventListener("click", reset);
    input.addEventListener("keydown", (e) => e.key === "Escape" && reset());
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!input.value.trim()) return;
      await search();
      const a = $("a", found);
      if (a) location.href = a.href;
    });
  }

  // ── Projects: one open at a time ────────────────────────────────────────────────────────────
  function projects() {
    const items = $$(".p"), views = $$(".view figure");
    const pick = (item) => {
      const v = views.find((f) => f.dataset.k === item.dataset.k);
      items.forEach((p) => {
        p.classList.toggle("on", p === item);
        $("button", p).setAttribute("aria-expanded", String(p === item));
      });
      if (v.classList.contains("on")) return;
      views.forEach((f) => {
        f.classList.toggle("was", f.classList.contains("on"));
        f.classList.toggle("on", f === v);
      });
    };
    items.forEach((p) =>
      $("button", p).addEventListener("click", () => {
        const before = p.getBoundingClientRect().top;
        pick(p);
        // Closing a taller item above must not throw the tapped one off a phone's screen.
        if (matchMedia("(max-width: 860px)").matches)
          setTimeout(() => {
            const y = p.getBoundingClientRect().top;
            if (y < top.offsetHeight || y > before) scrollBy({ top: y - top.offsetHeight - 12, behavior: calm ? "auto" : "smooth" });
          }, 480);
      }),
    );
  }
})();
