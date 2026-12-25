// The 3D part of the planet carousel, made with three.js.
// PlanetCarousel.jsx loads this file only when somebody scrolls near the planets, because three.js is big.

import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  MathUtils,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

const BACKGROUND = '#0b0c0a' // the same as --black in tokens.css
const SPIN = 0.16 // how fast the middle planet turns, in radians per second
const RING = 3.4 // how big the carousel is
const THIRD = (Math.PI * 2) / 3 // the planets stand at three equal places on a circle

export function startPlanets(canvas, planets, { onPick, onReady, still }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new Scene()
  scene.background = new Color(BACKGROUND)
  scene.fog = new Fog(BACKGROUND, 8, 19) // planets at the back get darker

  const camera = new PerspectiveCamera(30, 1, 0.1, 60)
  const sun = new DirectionalLight('#fff5e6', 3.6)
  sun.position.set(-0.68, 0.45, 0.61)
  scene.add(sun, new HemisphereLight('#aab4c8', '#2a2620', 0.9), makeStars())

  // Every planet sits in three boxes: "place" is its spot on the carousel, "look" is how you turned it, "model" is the planet.
  const stands = planets.map((planet) => {
    const place = new Group()
    const look = new Group()
    look.rotation.order = 'XYZ'
    look.scale.setScalar(planet.size)
    place.add(look)
    scene.add(place)
    return { place, look, up: planet.up, yaw: 0, pitch: 0, globe: null, scan: null }
  })

  let chosen = 0
  let turn = 0 // where the carousel is now. It follows "goal" smoothly.
  let goal = 0
  let push = 0 // the planet keeps turning a little after you let go
  let drag = null
  let seen = false
  let frame = 0
  let before = 0
  let gone = false

  // ---- Loading ----

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  async function load(i) {
    const { scene: model } = await loader.loadAsync(planets[i].model)
    if (gone) return
    model.traverse((part) => part.isMesh && prepare(part))
    model.rotation.y = Math.PI // the front of the planet looks at us
    stands[i].globe = model.getObjectByName('Globe')
    stands[i].scan = model.getObjectByName('Scan')
    if (stands[i].scan) stands[i].scan.userData.home = stands[i].scan.position.clone()
    stands[i].look.add(model)
    onReady(i)
    draw()
  }

  // glTF files cannot say "this only adds light", so our export tool wrote it into the extra data.
  function prepare(part) {
    const { material } = part
    const { add, power, order } = material.userData
    if (power && !material.userData.done) {
      material.userData.done = true
      material.color.multiplyScalar(power)
    }
    if (add) material.blending = AdditiveBlending
    if (material.transparent) material.depthWrite = false
    if (order) part.renderOrder = order
    if (material.map) material.map.anisotropy = 4
  }

  // ---- Drawing ----

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas.parentElement
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // On a narrow screen we step back until the middle planet fits.
    camera.position.set(0, 0.35, Math.max(6.7, 6.9 / camera.aspect))
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
    draw()
  }

  function pose(time) {
    // On a narrow screen the planets at the back come closer to the middle.
    const wide = MathUtils.clamp(camera.aspect / 1.9, 0.42, 1.1)
    stands.forEach((stand, i) => {
      const angle = (i - turn) * THIRD
      const front = Math.max(0, Math.cos(angle))
      stand.place.position.set(Math.sin(angle) * RING * wide, stand.up + (1 - front) * 0.35, (Math.cos(angle) - 1) * RING)
      stand.look.rotation.set(stand.pitch, stand.yaw, 0)
      if (stand.scan) moveScan(stand.scan, time)
    })
  }

  // Zor: a line of light goes over the whole planet, waits two seconds, and starts again. In the file it stands at 0.3.
  function moveScan(scan, time) {
    const at = still ? 0.3 : 1 - 2 * Math.min(1, (time % 10) / 8)
    scan.position.copy(scan.userData.home)
    scan.translateZ(at - 0.3)
    scan.scale.x = Math.max(0.001, Math.sqrt(1 - at * at) / 0.954)
  }

  function draw(time = before) {
    if (gone) return
    pose(time)
    renderer.render(scene, camera)
  }

  function tick(now) {
    frame = requestAnimationFrame(tick)
    const time = now / 1000
    const step = Math.min(0.1, time - before)
    before = time
    turn = still ? goal : MathUtils.damp(turn, goal, 4.5, step)
    stands.forEach((stand, i) => {
      if (i === chosen) {
        if (!drag) {
          stand.yaw += push * step
          push = MathUtils.damp(push, 0, 3, step)
          if (!still && stand.globe) stand.globe.rotateY(-SPIN * step)
        }
      } else {
        // The others turn back to their best side while they wait.
        stand.yaw = MathUtils.damp(stand.yaw, Math.round(stand.yaw / (Math.PI * 2)) * Math.PI * 2, 3, step)
        stand.pitch = MathUtils.damp(stand.pitch, 0, 3, step)
      }
    })
    draw(time)
  }

  function run() {
    cancelAnimationFrame(frame)
    if (!seen || document.hidden || gone) return
    before = performance.now() / 1000
    frame = requestAnimationFrame(tick)
  }

  // ---- Mouse and finger ----

  function look(x, y) {
    const stand = stands[chosen]
    stand.yaw += x
    stand.pitch = MathUtils.clamp(stand.pitch + y, -1.4, 1.4)
  }

  function down(event) {
    if (event.button !== 0) return
    drag = { x: event.clientX, y: event.clientY, far: 0, time: event.timeStamp }
    push = 0
    canvas.setPointerCapture(event.pointerId)
  }

  function move(event) {
    if (!drag) return
    const x = event.clientX - drag.x
    const y = event.clientY - drag.y
    const seconds = Math.max(0.001, (event.timeStamp - drag.time) / 1000)
    drag = { x: event.clientX, y: event.clientY, far: drag.far + Math.abs(x) + Math.abs(y), time: event.timeStamp }
    look(x * 0.008, y * 0.008)
    push = MathUtils.clamp((x * 0.008) / seconds, -4, 4)
  }

  function up(event) {
    if (!drag) return
    const click = event.type === 'pointerup' && drag.far < 6
    if (event.timeStamp - drag.time > 80 || still) push = 0
    drag = null
    if (click) pick(event)
  }

  // A click on a planet at the back brings it to the front.
  function pick(event) {
    const box = canvas.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * 2 - 1
    const y = 1 - ((event.clientY - box.top) / box.height) * 2
    const spot = new Vector3()
    const near = stands.map((stand) => {
      stand.place.getWorldPosition(spot)
      const edge = spot.clone().setY(spot.y + 1.25).project(camera).y
      spot.project(camera)
      return Math.hypot((x - spot.x) * camera.aspect, y - spot.y) / Math.abs(edge - spot.y)
    })
    if (near[chosen] < 1) return
    const best = near.indexOf(Math.min(...near))
    if (near[best] < 1.2) onPick(best)
  }

  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  document.addEventListener('visibilitychange', run)

  // Nothing is drawn while the planets are not on the screen.
  const watcher = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting
    run()
  })
  watcher.observe(canvas)
  const sizer = new ResizeObserver(resize)
  sizer.observe(canvas.parentElement)
  resize()

  // The middle one first, then the two at the back.
  load(chosen)
    .then(() => Promise.all([load(1), load(2)]))
    .catch((problem) => console.error('A planet could not be loaded.', problem))

  return {
    choose(i) {
      // Always go the short way round.
      goal += ((((i - goal) % 3) + 4) % 3) - 1
      chosen = i
      push = 0
    },
    look,
    stop() {
      gone = true
      cancelAnimationFrame(frame)
      watcher.disconnect()
      sizer.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      document.removeEventListener('visibilitychange', run)
      renderer.dispose()
    },
  }
}

function makeStars() {
  const spots = new Float32Array(900)
  for (let i = 0; i < spots.length; i += 3) {
    spots[i] = MathUtils.randFloatSpread(60)
    spots[i + 1] = MathUtils.randFloatSpread(26)
    spots[i + 2] = MathUtils.randFloat(-34, -20)
  }
  const shape = new BufferGeometry().setAttribute('position', new BufferAttribute(spots, 3))
  return new Points(shape, new PointsMaterial({ color: '#8f9488', size: 1.6, sizeAttenuation: false, fog: false }))
}
