import trolley from '../assets/images/luggage-toothed-trolley.webp'
import cello from '../assets/images/luggage-coffin-cello-case.webp'
import dog from '../assets/images/luggage-many-legged-dog.webp'
import cat from '../assets/images/luggage-horned-cat.webp'
import bird from '../assets/images/luggage-goat-skull-bird.webp'
import umbrella from '../assets/images/luggage-bat-umbrella.webp'
import machete from '../assets/images/luggage-bloody-machete.webp'
import scissors from '../assets/images/luggage-bloody-scissors.webp'

// Every luggage picture is 480 x 360.

// Tutorial: the ones that make carrying difficult.
export const difficult = [
  { name: 'Toothed Trolley', images: [trolley], text: 'Gets hungry while you carry it. When the teeth chatter, put it down for a moment.' },
  { name: 'Horned Cat In A Carrier', images: [cat], text: 'Hates being shaken. Walk, or she screams.' },
  { name: 'Goat-Skull Bird', images: [bird], text: 'Afraid of the dark. Keep your flashlight on, or it sings.' },
  { name: 'Many-Legged Dog', images: [dog], text: 'Trots away when nobody is looking.' },
  { name: 'Bat Umbrella', images: [umbrella], text: 'Bursts open at loud noises and blocks your view.' },
  { name: 'Coffin Cello Case', images: [cello], text: 'Very heavy. Clear the way first.' },
  {
    name: 'Bloody Machete and Bloody Scissors',
    images: [machete, scissors],
    text: 'Stun a monster when you left-click. They are loud, they wear out, and the owner still wants them back.',
  },
]

// The choices on the staff card.
export const allLuggage = [
  'Breathing Suitcase',
  'Toothed Trolley',
  'Flesh Duffel',
  'Coffin Cello Case',
  'Hat Box With An Eye',
  'Wrapped Bundle',
  'Duty Free Specimen',
  'Horned Cat In A Carrier',
  'Many-Legged Dog',
  'Goat-Skull Bird',
  'Bat Umbrella',
  'Bloody Machete',
  'Bloody Scissors',
  'Bone Saw In Evidence Case',
]
