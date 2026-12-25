import horzModel from '../assets/models/planet-horz.glb?url'
import mirhModel from '../assets/models/planet-mirh.glb?url'
import zorModel from '../assets/models/planet-zor.glb?url'
import horz from '../assets/images/planet-horz.webp'
import mirh from '../assets/images/planet-mirh.webp'
import zor from '../assets/images/planet-zor.webp'

// The 3D models come from the main menu of the game, made smaller for the web.
// The pictures are shown while a model loads, and on devices that cannot show 3D.
// "size" makes a planet bigger or smaller, "up" moves it up or down.
export const planets = [
  {
    name: 'Horz',
    model: horzModel,
    size: 1,
    up: -0.08,
    image: horz,
    text: 'Dark horror. Nullhaven Airport is here, and it is open.',
    alt: 'A grey concrete planet with a runway around it and suitcases on a belt.',
  },
  {
    name: 'Mirh',
    model: mirhModel,
    size: 1,
    up: 0,
    image: mirh,
    text: 'Magic. You can look at it from the menu. Not further.',
    alt: 'A green and purple planet, cracked open, with bone hands around a suitcase.',
  },
  {
    name: 'Zor',
    model: zorModel,
    size: 1.3,
    up: 0,
    image: zor,
    text: 'Flat, and see-through. Also only from the menu.',
    alt: 'A flat disc like an airport X-ray, with a blue skull in the middle.',
  },
]
