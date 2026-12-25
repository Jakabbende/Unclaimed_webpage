import { useEffect, useRef, useState } from 'react'
import { planets } from '../content/planets.js'
import Picture from './Picture.jsx'

const turns = { ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }

export default function PlanetCarousel() {
  const [current, setCurrent] = useState(0)
  const [loaded, setLoaded] = useState([]) // the numbers of the planets that are ready in 3D
  const stage = useRef(null)
  const canvas = useRef(null)
  const scene = useRef(null)
  const planet = planets[current]
  const next = (step) => setCurrent((now) => (now + step + planets.length) % planets.length)

  useEffect(() => {
    let left = false
    // Wait until somebody scrolls near the planets, then load the 3D part.
    const watcher = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        watcher.disconnect()
        try {
          const { startPlanets } = await import('./planetScene.js')
          if (left) return
          scene.current = startPlanets(canvas.current, planets, {
            still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            onPick: setCurrent,
            onReady: (i) => setLoaded((list) => [...list, i]),
          })
        } catch (problem) {
          // No 3D on this device: the pictures stay.
          console.warn('The 3D planets cannot be shown here.', problem)
        }
      },
      { rootMargin: '600px' },
    )
    watcher.observe(stage.current)
    return () => {
      left = true
      watcher.disconnect()
      scene.current?.stop()
      scene.current = null
    }
  }, [])

  useEffect(() => scene.current?.choose(current), [current, loaded])

  function turnWithKeys(event) {
    const turn = turns[event.key]
    if (!turn || !scene.current) return
    event.preventDefault()
    scene.current.look(...turn)
  }

  const is3d = loaded.includes(current)
  return (
    <div className="planets" role="group" aria-roledescription="carousel" aria-label="The three planets">
      <div
        ref={stage}
        className={is3d ? 'planet-stage is-3d' : 'planet-stage'}
        tabIndex={0}
        role="group"
        aria-label={`${planet.alt} Turn it with the arrow keys.`}
        onKeyDown={turnWithKeys}
      >
        <canvas ref={canvas} />
        <Picture src={planet.image} width={900} height={784} alt="" />
      </div>
      <div className="planet-controls">
        <button type="button" className="planet-arrow" onClick={() => next(-1)} aria-label="Previous planet">
          ←
        </button>
        <div className="planet-info" aria-live="polite">
          <h3>{planet.name}</h3>
          <p>{planet.text}</p>
        </div>
        <button type="button" className="planet-arrow" onClick={() => next(1)} aria-label="Next planet">
          →
        </button>
      </div>
      {is3d && <p className="small-note">Drag the planet to look around it.</p>}
    </div>
  )
}
