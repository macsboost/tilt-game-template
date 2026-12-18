// Open-world starter for Tilt Arcade: a streamed world, a third-person camera
// with mouse and stick look, a car to drive, things to collect and saved
// progress. It uses WebGL2 and no libraries, so there is no build step.
// Rules that keep it working in Tilt Arcade are in AGENTS.md.
const canvas = document.getElementById('screen'), hud = document.getElementById('hud')
const gl = canvas.getContext('webgl2', { antialias: true })
const tilt = window.tilt // undefined outside the arcade, so every call is guarded
if (!gl) hud.textContent = 'This game needs WebGL2.'

// ---- Drawing: one shader, coloured triangles, a sun and distance fog.
const SKY = [0.62, 0.77, 0.91], FAR = 330
const program = gl.createProgram()
for (const [type, source] of [[gl.VERTEX_SHADER, `#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec3 c;
  uniform mat4 vp, model; uniform vec3 eye; out vec3 colour; out float fog;
  void main(){ vec4 w = model * vec4(p, 1.0);
    float light = 0.45 + 0.55 * max(dot(normalize(mat3(model) * n), normalize(vec3(0.4, 0.8, 0.3))), 0.0);
    colour = c * light; fog = clamp(distance(w.xyz, eye) / ${FAR}.0, 0.0, 1.0); gl_Position = vp * w; }`],
  [gl.FRAGMENT_SHADER, `#version 300 es
  precision mediump float; in vec3 colour; in float fog; out vec4 o;
  void main(){ o = vec4(mix(colour, vec3(${SKY}), fog * fog), 1.0); }`]]) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader)
}
gl.linkProgram(program); gl.useProgram(program)
const uniform = name => gl.getUniformLocation(program, name)
const U = { vp: uniform('vp'), model: uniform('model'), eye: uniform('eye') }
gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE)

// A mesh is a flat list of position, normal and colour: nine numbers a corner.
function mesh(numbers) {
  const vao = gl.createVertexArray(), buffer = gl.createBuffer()
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(numbers), gl.STATIC_DRAW)
  for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12) }
  return { vao, buffer, count: numbers.length / 9 }
}
function drop(m) { gl.deleteVertexArray(m.vao); gl.deleteBuffer(m.buffer) }
function draw(m, model) { gl.uniformMatrix4fv(U.model, false, model); gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES, 0, m.count) }
function triangle(out, a, b, c, colour) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
  const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]
  for (const p of [a, b, c]) out.push(...p, ...n, ...colour)
}
// A box centred on x and z, standing on y.
function box(out, x, y, z, w, h, d, colour) {
  const x0 = x - w / 2, x1 = x + w / 2, y1 = y + h, z0 = z - d / 2, z1 = z + d / 2
  const quad = (a, b, c, e) => { triangle(out, a, b, c, colour); triangle(out, a, c, e, colour) }
  quad([x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1]); quad([x1, y, z0], [x0, y, z0], [x0, y1, z0], [x1, y1, z0])
  quad([x1, y, z1], [x1, y, z0], [x1, y1, z0], [x1, y1, z1]); quad([x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0])
  quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0])
}
const IDENTITY = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
// Place a mesh at a point, turned to face yaw. Yaw 0 faces +z.
const place = (x, y, z, yaw = 0, s = 1) => { const c = Math.cos(yaw) * s, n = Math.sin(yaw) * s; return [c, 0, -n, 0, 0, s, 0, 0, n, 0, c, 0, x, y, z, 1] }
function multiply(a, b) { const o = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o.push(a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]); return o }
function perspective(fov, aspect, near, far) { const f = 1 / Math.tan(fov / 2); return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0] }
function lookAt(e, t) {
  let fx = t[0] - e[0], fy = t[1] - e[1], fz = t[2] - e[2]; const fl = Math.hypot(fx, fy, fz) || 1; fx /= fl; fy /= fl; fz /= fl
  let sx = -fz, sz = fx; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl // side = forward x up
  const ux = -sz * fy, uy = sz * fx - sx * fz, uz = sx * fy
  return [sx, ux, -fx, 0, 0, uy, -fy, 0, sz, uz, -fz, 0, -(sx * e[0] + sz * e[2]), -(ux * e[0] + uy * e[1] + uz * e[2]), fx * e[0] + fy * e[1] + fz * e[2], 1]
}

// ---- The world is made from a formula, so it is endless and needs no files.
// Replace height() and props() with your own map, or load map files per chunk.
function hash(x, z) { let h = Math.imul(x, 374761393) + Math.imul(z, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296 }
function noise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz)
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
const height = (x, z) => noise(x / 180, z / 180) * 46 + noise(x / 47, z / 47) * 10 + noise(x / 13, z / 13) * 1.6 - 22
const ground = (x, z) => Math.max(0, height(x, z)) // water lies flat at 0
const CHUNK = 96, CELLS = 24, STEP = CHUNK / CELLS, RADIUS = 3
const chunks = new Map()
function buildChunk(cx, cz) {
  const out = [], boxes = [], x0 = cx * CHUNK, z0 = cz * CHUNK
  for (let i = 0; i < CELLS; i++) for (let j = 0; j < CELLS; j++) {
    const x = x0 + i * STEP, z = z0 + j * STEP, corner = (a, b) => [x + a * STEP, ground(x + a * STEP, z + b * STEP), z + b * STEP]
    const h = height(x + STEP / 2, z + STEP / 2), shade = 0.9 + hash(cx * CELLS + i, cz * CELLS + j) * 0.2
    const colour = (h < 0.05 ? [0.16, 0.42, 0.72] : h < 1.5 ? [0.8, 0.74, 0.5] : h < 20 ? [0.3, 0.55, 0.26] : [0.5, 0.5, 0.52]).map(v => v * shade)
    triangle(out, corner(0, 0), corner(0, 1), corner(1, 1), colour); triangle(out, corner(0, 0), corner(1, 1), corner(1, 0), colour)
  }
  for (let k = 0; k < 12; k++) {
    const x = x0 + hash(cx * 31 + k, cz * 17 - k) * CHUNK, z = z0 + hash(cx * 13 - k, cz * 29 + k) * CHUNK, h = height(x, z), r = hash(cx + k * 7, cz - k * 5)
    if (h < 1) continue
    if (noise(x / 260 + 50, z / 260 + 50) > 0.55) { // a town
      const w = 8 + r * 6, tall = 8 + hash(k, cx ^ cz) * 30, grey = 0.5 + r * 0.4
      box(out, x, h - 2, z, w, tall + 2, w, [grey, grey, grey * 1.08]); boxes.push([x, z, w / 2, w / 2, h + tall])
    } else { // a tree
      box(out, x, h - 0.5, z, 0.6, 3.5, 0.6, [0.36, 0.25, 0.14]); box(out, x, h + 3, z, 3, 3, 3, [0.16, 0.42 + r * 0.2, 0.18]); boxes.push([x, z, 0.4, 0.4, h + 6])
    }
  }
  const ox = x0 + hash(cx * 7, cz * 3) * CHUNK, oz = z0 + hash(cx * 5, cz * 11) * CHUNK
  const orb = height(ox, oz) > 1 ? { x: ox, y: ground(ox, oz) + 1.2, z: oz, id: cx + ',' + cz } : null
  return { mesh: mesh(out), boxes, orb, cx, cz }
}
// Keep the chunks around the player, build one a frame and drop the far ones.
function stream(x, z) {
  const px = Math.floor(x / CHUNK), pz = Math.floor(z / CHUNK)
  let best = null, bestD = Infinity
  for (let a = -RADIUS; a <= RADIUS; a++) for (let b = -RADIUS; b <= RADIUS; b++) {
    const d = a * a + b * b
    if (d < bestD && !chunks.has((px + a) + ',' + (pz + b))) { best = [px + a, pz + b]; bestD = d }
  }
  if (best) chunks.set(best[0] + ',' + best[1], buildChunk(best[0], best[1]))
  for (const [key, c] of chunks) if (Math.abs(c.cx - px) > RADIUS + 1 || Math.abs(c.cz - pz) > RADIUS + 1) { drop(c.mesh); chunks.delete(key) }
}
// Push a point out of any building or tree it is inside.
function blocked(p, margin) {
  let hit = false
  for (const c of chunks.values()) if (Math.abs(c.cx * CHUNK + CHUNK / 2 - p.x) < CHUNK && Math.abs(c.cz * CHUNK + CHUNK / 2 - p.z) < CHUNK)
    for (const [bx, bz, hx, hz, top] of c.boxes) {
      const dx = p.x - bx, dz = p.z - bz, px = hx + margin - Math.abs(dx), pz = hz + margin - Math.abs(dz)
      if (px <= 0 || pz <= 0 || p.y > top) continue
      if (px < pz) p.x += Math.sign(dx || 1) * px; else p.z += Math.sign(dz || 1) * pz
      hit = true
    }
  return hit
}

// ---- The player, the car and the camera.
const player = { x: 0, y: 0, z: 0, vy: 0, yaw: 0 }
const car = { x: 0, y: 0, z: 0, yaw: 0, speed: 0 }
const camera = { yaw: 0, pitch: -0.3, view: 0, idle: 0 }
const VIEWS = [7, 12, 0] // camera distance behind the player. 0 is first person
const state = { driving: false, score: 0, got: new Set(), started: false, dirty: false }
for (let r = 0; r < 4000 && height(player.x, player.z) < 3; r += 9) { player.x = Math.cos(r) * r; player.z = Math.sin(r) * r } // start on land
car.x = player.x + 6; car.z = player.z + 3
const bodyMesh = (() => { const o = []; box(o, 0, 0, 0, 0.7, 1.2, 0.45, [0.85, 0.25, 0.2]); box(o, 0, 1.2, 0, 0.45, 0.45, 0.45, [0.95, 0.8, 0.65]); return mesh(o) })()
const carMesh = (() => {
  const o = []; box(o, 0, 0.35, 0, 1.9, 0.6, 4.2, [0.1, 0.45, 0.9]); box(o, 0, 0.95, -0.3, 1.6, 0.55, 2, [0.75, 0.85, 0.95])
  for (const [x, z] of [[-0.95, 1.3], [0.95, 1.3], [-0.95, -1.3], [0.95, -1.3]]) box(o, x, 0, z, 0.3, 0.7, 0.7, [0.08, 0.08, 0.08])
  return mesh(o)
})()
const orbMesh = (() => { const o = []; box(o, 0, -0.5, 0, 1, 1, 1, [1, 0.82, 0.2]); return mesh(o) })()

// ---- Saved progress follows the player in the arcade (tilt.save, up to 16 KB).
function restore(data) {
  if (!data || typeof data !== 'object' || !Number.isFinite(data.x) || !Number.isFinite(data.z)) return
  Object.assign(player, { x: data.x, z: data.z, y: ground(data.x, data.z) })
  if (Number.isFinite(data.carX) && Number.isFinite(data.carZ)) Object.assign(car, { x: data.carX, z: data.carZ, yaw: +data.carYaw || 0 })
  camera.yaw = +data.yaw || 0; camera.view = (data.view | 0) % VIEWS.length
  state.score = Math.max(0, data.score | 0); state.got = new Set(Array.isArray(data.got) ? data.got.slice(-400).map(String) : [])
  tilt?.score(state.score)
}
function store() {
  state.dirty = false
  const data = { x: Math.round(player.x), z: Math.round(player.z), carX: Math.round(car.x), carZ: Math.round(car.z), carYaw: +car.yaw.toFixed(2),
    yaw: +camera.yaw.toFixed(2), view: camera.view, score: state.score, got: [...state.got].slice(-400) }
  if (tilt) tilt.save(data); else try { localStorage.setItem('open-world-save', JSON.stringify(data)) } catch {}
}
if (tilt) { tilt.on('init', () => restore(tilt.saved)); restore(tilt.saved) }
else try { restore(JSON.parse(localStorage.getItem('open-world-save'))) } catch {}
setInterval(() => { if (state.dirty) store() }, 5000)

// ---- Input: keyboard and mouse, a controller, or touch. All three feed the
// same move, look and button values, so the game code below does not care.
const keys = new Set(), look = { x: 0, y: 0 }, touch = { move: null, look: null }, pressed = { enter: false, view: false }
const wake = () => { if (!state.started) { state.started = true; tilt?.start() } }
addEventListener('keydown', e => { keys.add(e.code); if (!e.repeat) { if (e.code === 'KeyF') pressed.enter = true; if (e.code === 'KeyV') pressed.view = true } wake() })
addEventListener('keyup', e => keys.delete(e.code))
addEventListener('blur', () => keys.clear())
canvas.addEventListener('pointerdown', e => {
  wake()
  const stick = e.pointerType === 'touch' && e.clientX < innerWidth / 2
  touch[stick ? 'move' : 'look'] = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }
  // The mouse is taken for looking around. Esc frees it and opens the arcade's menu.
  if (e.pointerType === 'mouse' && !document.pointerLockElement && tilt?.mouse.available !== false) canvas.requestPointerLock?.()?.catch?.(() => {})
})
addEventListener('pointermove', e => {
  if (document.pointerLockElement) {
    // Some browsers report one huge jump as the mouse is taken, so skip that moment and cap each step.
    if (performance.now() - lockedAt > 120) { look.x += Math.max(-150, Math.min(150, e.movementX)); look.y += Math.max(-150, Math.min(150, e.movementY)) }
    return
  }
  const t = touch.look?.id === e.pointerId ? touch.look : touch.move?.id === e.pointerId ? touch.move : null
  if (!t) return
  if (t === touch.look) { look.x += (e.clientX - t.x) * 1.5; look.y += (e.clientY - t.y) * 1.5; t.x = e.clientX; t.y = e.clientY }
  else { t.dx = Math.max(-1, Math.min(1, (e.clientX - t.x) / 60)); t.dy = Math.max(-1, Math.min(1, (e.clientY - t.y) / 60)) }
})
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, e => { for (const k of ['move', 'look']) if (touch[k]?.id === e.pointerId) touch[k] = null })
let lockedAt = 0
document.addEventListener('pointerlockchange', () => { lockedAt = performance.now() })
let padBefore = []
function readInput(dt) {
  const dead = v => Math.abs(v) < 0.15 ? 0 : v, key = (...codes) => codes.some(c => keys.has(c)) ? 1 : 0
  const pad = [...(navigator.getGamepads?.() ?? [])].find(Boolean), button = i => pad?.buttons[i]?.value ?? 0
  const edge = i => button(i) > 0.5 && !(padBefore[i] > 0.5)
  const input = {
    x: key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft') + dead(pad?.axes[0] ?? 0) + (touch.move?.dx ?? 0),
    y: key('KeyS', 'ArrowDown') - key('KeyW', 'ArrowUp') + dead(pad?.axes[1] ?? 0) + (touch.move?.dy ?? 0),
    lookX: look.x * 0.0025 + dead(pad?.axes[2] ?? 0) * 2.6 * dt, lookY: look.y * 0.0025 + dead(pad?.axes[3] ?? 0) * 1.8 * dt,
    jump: key('Space') || button(0) > 0.5, run: key('ShiftLeft', 'ShiftRight') || button(10) > 0.5,
    gas: button(7), brake: button(6), enter: pressed.enter || edge(3), view: pressed.view || edge(13),
  }
  input.x = Math.max(-1, Math.min(1, input.x)); input.y = Math.max(-1, Math.min(1, input.y))
  look.x = look.y = 0; pressed.enter = pressed.view = false; padBefore = pad ? pad.buttons.map(b => b.value) : []
  if (pad && (input.x || input.y || input.jump || input.gas)) wake()
  return input
}

// ---- One step of the game.
function update(dt) {
  const input = readInput(dt)
  camera.yaw -= input.lookX; camera.pitch = Math.max(-1.25, Math.min(0.9, camera.pitch - input.lookY))
  camera.idle = input.lookX || input.lookY ? 0 : camera.idle + dt
  if (input.view) { camera.view = (camera.view + 1) % VIEWS.length; state.dirty = true }
  if (input.enter) {
    if (state.driving) { state.driving = false; player.x = car.x - Math.cos(car.yaw) * 2.2; player.z = car.z + Math.sin(car.yaw) * 2.2; car.speed = 0 }
    else if (Math.hypot(car.x - player.x, car.z - player.z) < 4.5) state.driving = true
  }
  if (state.driving) {
    const drive = Math.max(-1, Math.min(1, -input.y + input.gas - input.brake))
    car.speed += drive * 22 * dt; car.speed *= 1 - (height(car.x, car.z) < 0 ? 2.5 : 0.7) * dt
    car.yaw -= input.x * 1.9 * dt * Math.max(-1, Math.min(1, car.speed / 7))
    car.x += Math.sin(car.yaw) * car.speed * dt; car.z += Math.cos(car.yaw) * car.speed * dt
    if (blocked(car, 1.4)) car.speed *= -0.3
    Object.assign(player, { x: car.x, z: car.z, yaw: car.yaw, vy: 0 })
    // With no look input for a moment, the camera settles behind the car.
    if (camera.idle > 1 && Math.abs(car.speed) > 2) { const d = Math.atan2(Math.sin(car.yaw - camera.yaw), Math.cos(car.yaw - camera.yaw)); camera.yaw += d * Math.min(1, dt * 2.5) }
  } else {
    const amount = Math.hypot(input.x, input.y)
    if (amount > 0.05) {
      // Stick up walks away from the camera; right walks to the camera's right.
      const fx = Math.sin(camera.yaw), fz = Math.cos(camera.yaw), mx = -input.y * fx - input.x * fz, mz = -input.y * fz + input.x * fx
      const speed = (input.run ? 9.5 : 5.5) * Math.min(1, amount) * (height(player.x, player.z) < -0.6 ? 0.45 : 1)
      player.x += mx / amount * speed * dt; player.z += mz / amount * speed * dt; player.yaw = Math.atan2(mx, mz)
    }
    blocked(player, 0.45)
  }
  car.y = ground(car.x, car.z)
  const floor = ground(player.x, player.z)
  if (!state.driving && input.jump && player.y <= floor + 0.01) player.vy = 9
  player.vy -= 25 * dt; player.y += player.vy * dt
  if (player.y <= floor || state.driving) { player.y = floor; player.vy = 0 }
  for (const c of chunks.values()) if (c.orb && !state.got.has(c.orb.id) && Math.hypot(c.orb.x - player.x, c.orb.z - player.z) < 2.2) {
    state.got.add(c.orb.id); state.score += 100; state.dirty = true; tilt?.score(state.score)
  }
  if (amountMoved(player) > 20) state.dirty = true
  stream(player.x, player.z)
}
let savedAt = { x: player.x, z: player.z }
function amountMoved(p) { const d = Math.hypot(p.x - savedAt.x, p.z - savedAt.z); if (d > 20) savedAt = { x: p.x, z: p.z }; return d }

function render(time) {
  const first = VIEWS[camera.view] === 0, head = [player.x, player.y + (state.driving ? 1.3 : 1.6), player.z]
  const dir = [Math.sin(camera.yaw) * Math.cos(camera.pitch), Math.sin(camera.pitch), Math.cos(camera.yaw) * Math.cos(camera.pitch)]
  const back = VIEWS[camera.view] * (state.driving ? 1.4 : 1)
  const eye = first ? head : [head[0] - dir[0] * back, head[1] - dir[1] * back + 0.6, head[2] - dir[2] * back]
  eye[1] = Math.max(eye[1], ground(eye[0], eye[2]) + 0.4) // never under the ground
  const target = first ? [eye[0] + dir[0], eye[1] + dir[1], eye[2] + dir[2]] : [head[0], head[1] + 0.6, head[2]]
  gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(...SKY, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
  gl.uniformMatrix4fv(U.vp, false, multiply(perspective(1.1, canvas.width / canvas.height, 0.2, FAR + 40), lookAt(eye, target))); gl.uniform3fv(U.eye, eye)
  for (const c of chunks.values()) {
    draw(c.mesh, IDENTITY)
    if (c.orb && !state.got.has(c.orb.id)) draw(orbMesh, place(c.orb.x, c.orb.y + Math.sin(time * 3) * 0.2, c.orb.z, time * 2, 0.8))
  }
  draw(carMesh, place(car.x, car.y, car.z, car.yaw))
  if (!state.driving && !first) draw(bodyMesh, place(player.x, player.y, player.z, player.yaw))
  const near = !state.driving && Math.hypot(car.x - player.x, car.z - player.z) < 4.5
  hud.textContent = `Score ${state.score}` + (state.started ? near ? '\nF or Y: drive' : state.driving ? '\nF or Y: get out' : '' : '\nClick to look around. WASD or left stick to move.\nSpace jump · Shift run · F drive · V camera')
}
let before = 0
function frame(now) {
  const dt = Math.min(0.05, (now - before) / 1000 || 0); before = now
  update(dt); render(now / 1000)
  window.__frames = (window.__frames || 0) + 1
  requestAnimationFrame(frame)
}
// For your own tests in the browser console.
window.world = { player, car, camera, state, chunks }
if (gl) { player.y = ground(player.x, player.z); requestAnimationFrame(frame) }
