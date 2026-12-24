import { useState } from 'react'
import { site, trailerReady } from '../config/site.js'
import Picture from './Picture.jsx'
import blackout from '../assets/images/blackout-light.webp'
import lab from '../assets/images/lab.webp'
import machete from '../assets/images/machete.webp'
import claimDesk from '../assets/images/claim-desk.webp'

// YouTube is contacted only after the click, not when the page opens.
function Trailer() {
  const [playing, setPlaying] = useState(false)
  if (playing) {
    return (
      <iframe
        className="trailer-frame"
        src={`https://www.youtube-nocookie.com/embed/${site.trailer.youtubeId}?autoplay=1&cc_load_policy=1`}
        title="Unclaimed trailer"
        allow="autoplay; encrypted-media; fullscreen"
        allowFullScreen
      />
    )
  }
  return (
    <button className="trailer-frame trailer-poster" onClick={() => setPlaying(true)}>
      <Picture src={claimDesk} width={960} height={540} alt="" />
      <span className="button">Play the trailer</span>
      <small>This loads a video from YouTube.</small>
    </button>
  )
}

const shots = [
  { src: blackout, width: 1200, height: 675, alt: 'A laboratory with a blood stain on the floor. A black creature stands frozen under a big lamp.', caption: 'Exam lab. The lamp is the only reason it is standing still.' },
  { src: machete, width: 900, height: 675, alt: 'First-person view: a hand holds a bloody machete while the tall Customs Officer waits in a dark corridor.', caption: 'Lost property, in use.' },
  { src: lab, width: 960, height: 540, alt: 'The same laboratory, empty, with green tanks along the wall.', caption: 'The part of the airport that is not on the signs.' },
]

export default function TrailerSlot() {
  return (
    <section id="trailer" className="band trailer" aria-labelledby="trailer-title">
      {trailerReady ? (
        <>
          <h2 id="trailer-title">Trailer</h2>
          <Trailer />
        </>
      ) : (
        <div className="trailer-notice">
          <h2 id="trailer-title">Flight delayed</h2>
          <p>
            The trailer is not finished. The camera operator went to look for a suitcase. Here are pictures from the airport instead.
          </p>
        </div>
      )}
      <div className="shots">
        {shots.map(({ caption, ...picture }) => (
          <figure key={caption}>
            <Picture {...picture} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="small-note">Screenshots from development. Things may still move.</p>
    </section>
  )
}
