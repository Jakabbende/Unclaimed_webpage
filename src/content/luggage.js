import suitcase from '../assets/images/luggage-breathing-suitcase.webp'
import trolley from '../assets/images/luggage-toothed-trolley.webp'
import duffel from '../assets/images/luggage-flesh-duffel.webp'
import cello from '../assets/images/luggage-coffin-cello-case.webp'
import hatBox from '../assets/images/luggage-hat-box.webp'
import dog from '../assets/images/luggage-many-legged-dog.webp'
import cat from '../assets/images/luggage-horned-cat.webp'
import bird from '../assets/images/luggage-goat-skull-bird.webp'
import umbrella from '../assets/images/luggage-bat-umbrella.webp'
import machete from '../assets/images/luggage-bloody-machete.webp'
import scissors from '../assets/images/luggage-bloody-scissors.webp'

// Every luggage picture is 480 x 360.

// Landing page: a picture and the owner's own words.
export const inOurCare = [
  { name: 'Breathing Suitcase', image: suitcase, quote: 'It was packed in a hurry and has not caught its breath since.' },
  { name: 'Toothed Trolley', image: trolley, quote: 'It ate my passport. I would like both of them back.' },
  { name: 'Flesh Duffel', image: duffel, quote: 'It is NOT a bomb. It is a gym bag made of skin. I do not see why that is worse.' },
  { name: 'Coffin Cello Case', image: cello, quote: 'I play the cello. The cello plays back. Knock twice, it is polite.' },
  { name: 'Hat Box With An Eye', image: hatBox, quote: 'My hat is very observant. Please do not shine things at it.' },
  { name: 'Many-Legged Dog', image: dog, quote: 'Good boy. Walks himself. I have lost count of his paws.' },
]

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
