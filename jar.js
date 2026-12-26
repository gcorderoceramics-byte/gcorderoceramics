// The photographs at the foot of the home page: cut-out pots lying in a heap, like marbles in a jar.
// Scrolling the page shakes the jar, and so does tilting or shaking the phone it is on. Clicking or tapping a pot lifts it out, upright and large; a second click opens it.
// Shapes come from cutouts.js, the physics from matter.min.js (Matter.js, MIT licence).
function startJar(box, calm, button) {
  const {Engine, Bodies, Body, Composite, Vertices, Query} = Matter;
  let liftedAt = 0, engine, pots = [], width = 0, height = 0, chosen = null, running = false, quiet = 0, frames = 0, tip = 0, lean = {x: 0, y: 1}, lastY = scrollY;

  function build() {
    choose(null);
    tip = 0;
    lean = {x: 0, y: 1};
    width = box.clientWidth;
    // Side of a square as large as each pot: chosen so the heap stays about as tall however many pots there are.
    const size = Math.max(74, Math.min(195, Math.sqrt(Math.max(1050, Math.min(1500, width * 1.1 + 900)) * 0.72 * width / box.querySelectorAll("a").length)));
    engine = Engine.create({positionIterations: 10, velocityIterations: 8});
    let area = 0;
    pots = [...box.querySelectorAll("a")].map((el) => {
      const halo = el.previousElementSibling;   // the soft background, moved together with its pot but always behind all pots
      const c = CUTOUTS[el.dataset.photo];
      const hull = c.hull.map(([x, y]) => ({x, y}));
      let k = size / Math.sqrt(Math.abs(Vertices.area(hull, true)));
      k = Math.min(k, size * 1.75 / Math.max(c.w, c.h));
      const mid = Vertices.centre(hull);
      area += Math.abs(Vertices.area(hull, true)) * k * k;
      el.style.width = c.w * k + "px";
      el.style.height = c.h * k + "px";
      el.style.transformOrigin = `${mid.x * k}px ${mid.y * k}px`;
      Object.assign(halo.style, {width: el.style.width, height: el.style.height, transformOrigin: el.style.transformOrigin});
      return {el, halo, w: c.w * k, h: c.h * k, mx: mid.x * k, my: mid.y * k, natural: Math.max(c.w, c.h) / (Math.max(c.w, c.h) * k),
        points: hull.map((p) => ({x: p.x * k, y: p.y * k}))};
    });
    height = Math.round(area / 0.72 / width + size * 0.8);
    box.style.height = height + "px";
    const wall = {isStatic: true, friction: 0.3}, d = 600;
    Composite.add(engine.world, [
      Bodies.rectangle(width / 2, height + d / 2, width + 2 * d, d, wall),
      Bodies.rectangle(width / 2, -d / 2 - height, width + 2 * d, d, wall),
      Bodies.rectangle(-d / 2, 0, d, height * 6, wall),
      Bodies.rectangle(width + d / 2, 0, d, height * 6, wall)]);
    const across = Math.max(2, Math.floor(width / (size * 1.5)));
    pots.forEach((p, i) => {
      const x = (i % across + 0.5) * width / across, y = height - size - Math.floor(i / across) * size * 1.3;
      p.body = Bodies.fromVertices(x, y, [p.points], {restitution: 0.25, friction: 0.25, frictionAir: 0.012, slop: 0.5});
      Body.setAngle(p.body, (Math.random() - 0.5) * 2.4);
      Composite.add(engine.world, p.body);
    });
    for (let i = 0; i < 260; i++) step();   // let the heap settle before anyone sees it
    // Take away the empty space above the heap, leaving room for one pot to jump.
    const spare = Math.round(Math.min(...pots.map((p) => p.body.bounds.min.y)) - size * 0.9);
    if (spare > 0) {
      height -= spare;
      box.style.height = height + "px";
      engine.world.bodies.forEach((b) => Body.setPosition(b, {x: b.position.x, y: b.position.y - spare}));
    }
    // From here on a lid keeps the pots below the heading.
    Body.setPosition(engine.world.bodies[1], {x: width / 2, y: -d / 2});
    pots.forEach(show);
  }

  function step() {
    engine.gravity.x = lean.x + tip;
    engine.gravity.y = lean.y;
    Engine.update(engine, 1000 / 60);
    pots.forEach(({body: b}) => {
      if (b.position.x < 0 || b.position.x > width || b.position.y > height || b.position.y < -height / 2) {   // never lose one through a wall
        Body.setPosition(b, {x: Math.min(Math.max(b.position.x, 90), width - 90), y: Math.max(90, Math.min(b.position.y, height - 90))});
        Body.setVelocity(b, {x: 0, y: 0});
      }
    });
  }
  const pose = (p, x, y, angle, scale) => { p.halo.style.transform = p.el.style.transform = `translate(${x - p.mx}px,${y - p.my}px) rotate(${angle}rad) scale(${scale})`; };
  const show = (p) => { if (p !== chosen) pose(p, p.body.position.x, p.body.position.y, p.body.angle, 1); };

  function tick() {
    step();
    tip *= 0.96;
    pots.forEach(show);
    quiet = pots.every(({body: b}) => b.speed < 0.25 && b.angularSpeed < 0.004) ? quiet + 1 : 0;
    if (quiet < 30 && frames++ < 270) requestAnimationFrame(tick); else running = false;
  }
  function wake() { quiet = frames = 0; if (!running) { running = true; requestAnimationFrame(tick); } }

  addEventListener("scroll", () => {
    const moved = Math.max(-70, Math.min(70, scrollY - lastY));
    lastY = scrollY;
    const b = box.getBoundingClientRect();
    if (calm.matches || !b.height || b.top > innerHeight || b.bottom < 0 || Math.abs(moved) < 1) return;
    if (chosen && Math.abs(scrollY - liftedAt) > 60) choose(null);
    const push = Math.abs(moved), any = () => Math.random() * 2 - 1, cap = (v, m) => Math.max(-m, Math.min(m, v));
    tip = cap(tip + moved * 0.012, 0.8);   // the jar tips one way going down, the other going up
    pots.forEach(({body}) => {
      if (body.isStatic) return;
      Body.setVelocity(body, {x: cap(body.velocity.x + any() * push * 0.06, 11), y: cap(body.velocity.y - Math.random() * push * 0.09, 13)});
      Body.setAngularVelocity(body, cap(body.angularVelocity + any() * push * 0.0025, 0.16));
    });
    wake();
  }, {passive: true});

  // The phone's own movement. The sensor reports gravity and shaking together, in units of 9.8 = one g.
  let slow = null, since = {x: 0, y: 1};
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const flip = apple ? -1 : 1;   // iPhones count the other way round
  function sense(e) {
    const a = e.accelerationIncludingGravity;
    if (!a || a.x === null || a.y === null) return;
    const turn = ((screen.orientation && screen.orientation.angle) || 0) * Math.PI / 180, c = Math.cos(turn), n = Math.sin(turn);
    const x = -flip * (a.x * c - a.y * n) / 9.8, y = flip * (a.x * n + a.y * c) / 9.8;
    slow = slow ? {x: slow.x + (x - slow.x) * 0.12, y: slow.y + (y - slow.y) * 0.12} : {x, y};
    const jolt = Math.hypot(x - slow.x, y - slow.y), cap = (v) => Math.max(-6, Math.min(6, v));
    const b = box.getBoundingClientRect();
    if (b.top > innerHeight || b.bottom < 0) return;
    // Tilt counts as it is; shaking counts double, so a flick of the wrist is enough.
    const k = jolt > 0.15 ? 2 : 0;
    lean = {x: cap(slow.x * 1.6 + (x - slow.x) * k), y: cap(slow.y + (y - slow.y) * k)};
    if (jolt > 0.8) choose(null);
    // An ordinary hand tremor should not keep the pots awake.
    if (k || Math.hypot(slow.x - since.x, slow.y - since.y) > 0.12) { since = {...slow}; wake(); }
  }
  // On a phone or tablet the button stays in view until the first reading arrives, so nobody is left without a way in.
  // iPhones and iPads give readings only after the visitor taps and agrees; most others give them straight away.
  let listening = false, alive = false;
  const say = (key) => { button.dataset.say = key; button.textContent = t(key); };
  function reading(e) {
    const a = e.accelerationIncludingGravity;
    if (!alive && a && a.x !== null) {
      alive = true;
      button.hidden = true;
      pots.forEach(({body}) => { body.friction = 0.04; body.frictionStatic = 0.1; });   // looser, so tilting makes them slide
    }
    sense(e);
  }
  function listen() { if (!listening) { listening = true; addEventListener("devicemotion", reading); } }
  if (navigator.maxTouchPoints > 0 && matchMedia("(any-pointer: coarse)").matches) {
    button.hidden = false;
    button.addEventListener("click", async () => {
      let answer = "granted";
      try { if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) answer = await DeviceMotionEvent.requestPermission(); }
      catch (err) { answer = "denied"; }
      listen();
      setTimeout(() => { if (!alive) say("noshake"); }, answer === "granted" ? 1500 : 0);
    });
    if (!calm.matches) listen();   // with "reduce motion" on, only a tap on the button starts it
  }

  function choose(p) {
    if (p === chosen) return;
    const old = chosen;
    chosen = p;
    box.classList.toggle("choosing", !!p);
    if (old) {
      old.el.classList.remove("chosen");
      old.timer = setTimeout(() => old.el.classList.remove("moving"), 400);   // slides back into the heap
      show(old);
      Body.setStatic(old.body, false);
      Body.setVelocity(old.body, {x: 0, y: 0});
      wake();
    }
    if (!p) return;
    liftedAt = scrollY;
    Body.setStatic(p.body, true);
    p.el.classList.add("chosen", "moving");
    clearTimeout(p.timer);
    const view = box.getBoundingClientRect(), edge = 12;
    const k = Math.min(p.natural, Math.min(innerHeight * 0.72, 620) / p.h, (Math.min(view.width, 620)) / p.w);
    const w = p.w * k, h = p.h * k, top = Math.max(-view.top + edge, -80), bottom = Math.max(top + h, Math.min(innerHeight - view.top - edge, height + 40));
    const left = Math.min(Math.max(p.body.position.x - w / 2, 0), width - w);
    const up = Math.min(Math.max(p.body.position.y - h / 2, top), bottom - h);
    p.area = {left, top: up, right: left + w, bottom: up + h};
    pose(p, left + p.mx * k, up + p.my * k, Math.round(p.body.angle / (2 * Math.PI)) * 2 * Math.PI, k);
  }

  const at = (e) => { const b = box.getBoundingClientRect(); return {x: e.clientX - b.left, y: e.clientY - b.top}; };
  function under(point) {
    if (chosen) {
      const a = chosen.area;
      if (point.x > a.left && point.x < a.right && point.y > a.top && point.y < a.bottom) return chosen;
    }
    const hit = Query.point(pots.map((p) => p.body), point)[0];
    return hit ? pots.find((p) => p.body === hit || p.body === hit.parent) : null;
  }
  box.addEventListener("pointermove", (e) => { box.style.cursor = under(at(e)) ? "pointer" : ""; });
  addEventListener("keydown", (e) => { if (e.key === "Escape") choose(null); });
  // The first click lifts a pot, the second opens it. A click beside it puts it back.
  box.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const p = under(at(e));
    if (p && p === chosen) p.el.click(); else choose(p);
  });
  document.addEventListener("click", (e) => { if (!box.contains(e.target)) choose(null); });
  box.addEventListener("focusin", (e) => { const p = pots.find((q) => q.el === e.target); if (p && p.el.matches(":focus-visible")) choose(p); });
  box.addEventListener("focusout", () => choose(null));

  build();
  let was = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== was) { was = innerWidth; build(); } });
}
