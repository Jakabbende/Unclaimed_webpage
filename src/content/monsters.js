import officer from '../assets/images/monster-officer.webp'
import noise from '../assets/images/monster-noise.webp'
import blackout from '../assets/images/monster-blackout.webp'
import cloakroom from '../assets/images/monster-cloakroom.webp'
import pillow from '../assets/images/monster-pillow.webp'

// "line" is for the landing page. "does", "rule" and "stamp" are for the tutorial.
// The order is the same as in the group picture, from the left.
export const monsters = [
  {
    id: 'customs-officer',
    name: 'Customs Officer',
    line: 'Three metres tall. No running with luggage.',
    slogan: 'He has one rule. He has had it for a very long time.',
    does: '“DENIED” is stamped over his eyes and a receipt hangs where his tongue should be. He comes for you if you run with luggage.',
    rule: 'Walk. If he is already coming, drop the bag or get out of his sight.',
    stamp: 'No running',
    image: { src: officer, width: 420, height: 560 },
    alt: 'A very tall, thin officer in a yellow vest holds up a red DENIED stamp.',
  },
  {
    id: 'noise-complaint',
    name: 'Noise Complaint',
    line: 'Cannot see you. Does not need to.',
    slogan: 'It has never seen you. It has heard a lot about you.',
    does: 'Blind, with enormous ears. Runs at noise.',
    rule: 'Sneak or stand still, and it walks past. If it is already coming, drop your bag and sneak away from the noise.',
    stamp: 'Quiet please',
    image: { src: noise, width: 570, height: 428 },
    alt: 'A pale creature on four long arms, with two pink ears bigger than its body.',
  },
  {
    id: 'blackout',
    name: 'Blackout',
    line: 'Lives wherever the light is not.',
    slogan: 'Somebody has to turn off the lights at night.',
    does: 'Tar and rags. Hunts in the dark.',
    rule: 'Your flashlight holds it back for a few seconds, then it gets used to it. Ask the control room for a big light. That stops it for as long as the light is on.',
    stamp: 'Keep lit',
    image: { src: blackout, width: 630, height: 473 },
    alt: 'A black shape of hanging tar with white eyes, an open mouth and very long arms.',
  },
  {
    id: 'cloakroom-attendant',
    name: 'Cloakroom Attendant',
    line: 'Just a coat stand. Keep looking at it.',
    slogan: 'May I take that? I have already taken that.',
    does: 'A coat stand with teeth. Only moves when nobody looks. Steals your bag.',
    rule: 'Stare at it. After a few seconds it is ashamed and gives up.',
    stamp: 'Do not blink',
    image: { src: cloakroom, width: 450, height: 600 },
    alt: 'A coat stand wearing a long brown coat with a row of teeth down the front, and a small bald head.',
  },
  {
    id: 'neck-pillow',
    name: 'Neck Pillow',
    line: 'Very comfortable. Will not let go.',
    slogan: 'Complimentary comfort. It will not let you leave without it.',
    does: 'Sleeps on the floor. Walks on its fingers. Clamps onto your neck and snores until everything hears you.',
    rule: 'Sneak past it. If it has you, a friend pulls it off with E. Alone, sneak until it falls asleep.',
    stamp: 'Do not try on',
    image: { src: pillow, width: 450, height: 338 },
    alt: 'A grey neck pillow standing on six thin, finger-like legs.',
  },
]
