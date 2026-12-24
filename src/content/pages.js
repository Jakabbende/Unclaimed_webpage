// The name and description of every page.
// Used in two places: the browser tab, and scripts/make-pages.js after a build.

export const pages = {
  home: {
    path: '/',
    title: 'Unclaimed: lost luggage, still breathing',
    description:
      'A free co-op horror comedy about the night shift at an airport that should be closed. Find the living luggage, carry it to the desk, hand it back. In development.',
  },
  tutorial: {
    path: '/tutorial',
    title: 'How to survive a shift | Unclaimed',
    description: 'Your first shift at Nullhaven Airport: the controls, the monsters, the difficult luggage and the control room.',
  },
  download: {
    path: '/download',
    title: 'Download | Unclaimed',
    description: 'The game will be free and will not need an account. See if it is ready.',
  },
  account: {
    path: '/account',
    title: 'Staff entrance | Unclaimed',
    description: 'Staff cards for the night shift. You do not need one to play or download.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy | Unclaimed',
    description: 'What this website stores about you, in simple words.',
  },
}

export const notFound = {
  title: 'This page is unclaimed',
  description: 'Nobody has come to collect it.',
}
