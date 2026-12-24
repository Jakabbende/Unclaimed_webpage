// "keys" are drawn as keyboard keys, "note" is the small word after them.
export const controls = [
  { keys: ['W', 'A', 'S', 'D'], note: 'and mouse', action: 'Move and look' },
  { keys: ['Shift'], action: 'Run (loud)' },
  { keys: ['C'], note: 'hold', action: 'Sneak (quiet)' },
  { keys: ['Space'], action: 'Jump' },
  { keys: ['E'], action: 'Pick up, drop, use' },
  { keys: ['Left click'], action: 'Use the item in your hands' },
  { keys: ['F'], action: 'Flashlight' },
  { keys: ['V'], note: 'hold', action: 'Walkie-talkie' },
  { keys: ['M'], action: 'Read the map, if you have it' },
  { keys: ['Q'], action: 'Other item (hold: put it down)' },
  { keys: ['Esc'], action: 'Pause menu' },
]

export const controlRoomKeys = [
  { keys: ['A', 'D'], action: 'Change camera' },
  { keys: ['W', 'S'], action: 'Choose a door' },
  { keys: ['Space'], action: 'Open or close it' },
  { keys: ['1', '8'], join: 'to', action: 'Switch the big lights' },
  { keys: ['B'], action: 'Reset the power' },
  { keys: ['E', 'Esc'], join: 'or', action: 'Stand up' },
]

// The eight big lights, in the same order as in the game.
export const bigLights = ['Claim hall', 'Sorting hall', 'Arrivals', 'Security', 'Generator', 'Exam lab', 'Containment', 'Cold store']
