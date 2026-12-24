// The switchboard of the website.
// Fill in a value here and the pages change by themselves.
// An empty value ('') means "not ready yet", and the site says so honestly.

export const site = {
  // The full public address, without a slash at the end.
  // Link previews (Discord and so on) need it to find the picture.
  url: 'https://jakabbende.github.io/Unclaimed_webpage',

  trailer: {
    // Only the id from the YouTube address.
    // In https://www.youtube.com/watch?v=abc123 the id is 'abc123'.
    youtubeId: '',
  },

  download: {
    // Example: 'https://github.com/OWNER/REPO/releases/latest/download/Unclaimed-Windows.zip'
    url: '',
    version: '', // '0.1'
    date: '', // '1 March 2027'
    size: '', // '450 MB'
    system: 'Windows',
  },

  account: {
    // Stays false until the login in src/account/auth.js is really connected.
    ready: false,
    minimumAge: 16,
  },
}

export const trailerReady = site.trailer.youtubeId !== ''
export const downloadReady = site.download.url !== ''
