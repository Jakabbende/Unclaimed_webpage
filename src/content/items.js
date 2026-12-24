import plan from '../assets/images/item-evacuation-plan.webp'
import lamp from '../assets/images/item-runway-lamp.webp'
import slippers from '../assets/images/item-slippers.webp'
import passenger from '../assets/images/item-passenger.webp'
import sign from '../assets/images/item-priority-sign.webp'
import exit from '../assets/images/item-portable-exit.webp'
import coffee from '../assets/images/item-coffee.webp'

// Every item picture is 300 x 320.
export const items = [
  { name: 'Evacuation Plan', image: plan, does: 'Shows every room, every door and where you are', but: 'You see the plan and not much else' },
  { name: 'Runway Lamp', image: lamp, does: 'A much stronger flashlight', but: 'Heavy, and shy luggage sees you from far away' },
  { name: 'Quiet Room Slippers', image: slippers, does: 'Your steps make no noise', but: 'No grip: you slide' },
  { name: 'Wind-Up Passenger', image: passenger, does: 'Walks away and complains. Everything with ears follows him', but: 'Fourteen seconds, then somebody has to fetch him' },
  { name: 'Priority Sign', image: sign, does: 'Run with luggage for fifteen seconds. The officer looks away', but: 'Loud, and only three uses' },
  { name: 'Portable Exit', image: exit, does: 'A light you can put down', but: 'It has no switch' },
  { name: 'Transit Coffee', image: coffee, does: 'Ten seconds of speed, three sips', but: 'Then everybody hears your stomach' },
]
