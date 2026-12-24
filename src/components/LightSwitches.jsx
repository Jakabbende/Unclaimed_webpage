import { useState } from 'react'
import { bigLights } from '../content/controls.js'
import Picture from './Picture.jsx'
import controlRoom from '../assets/images/control-room.webp'

const maximum = 3

// A small working copy of the light panel in the control room.
// The fourth light trips the power, the same as in the game.
export default function LightSwitches() {
  const [on, setOn] = useState([1, 5]) // Sorting hall and Exam lab, like in the picture
  const [tripped, setTripped] = useState(false)

  function flip(index) {
    if (on.includes(index)) {
      setOn(on.filter((other) => other !== index))
    } else if (on.length === maximum) {
      setOn([])
      setTripped(true)
    } else {
      setOn([...on, index])
    }
  }

  let message = `${on.length} of ${maximum} lights on.`
  if (on.length === maximum) message = 'Three lights are fine.'
  if (tripped) message = 'Four lights, and nobody has any. Reset the power.'

  return (
    <div className={tripped ? 'control-panel is-tripped' : 'control-panel'}>
      <Picture
        src={controlRoom}
        width={1400}
        height={501}
        alt="The control room screen in the game: a camera picture of the sorting hall and a map of the airport with its doors."
      />
      <div className="switches" role="group" aria-label="Big lights, try them">
        {bigLights.map((name, index) => (
          <button key={name} aria-pressed={on.includes(index)} disabled={tripped} onClick={() => flip(index)}>
            <span aria-hidden="true">{index + 1}</span> {name}
          </button>
        ))}
      </div>
      <div className="switch-status">
        <p role="status">{message}</p>
        {tripped && (
          <button className="button" onClick={() => setTripped(false)}>
            Reset the power
          </button>
        )}
      </div>
    </div>
  )
}
