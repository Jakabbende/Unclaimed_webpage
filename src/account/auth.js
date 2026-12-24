// THE LOGIN IS NOT CONNECTED YET.
//
// The buttons on the account page call these five functions. Right now each of
// them only answers "not connected". Nothing is sent and nothing is saved.
//
// To connect a login service later:
//   1. Put the real code inside these functions. The page itself can stay as it is.
//   2. Return { ok: true } when it worked, or { ok: false, message: '...' } when not.
//   3. Set account.ready to true in src/config/site.js.
//   4. Update the privacy page, because then the site does store something.
//
// Never put a secret key in this file. Everything in src/ can be read by everybody.

const notConnected = {
  ok: false,
  message: 'The staff entrance is not connected yet. Nothing was sent and nothing was saved.',
}

export async function register() {
  return notConnected
}

export async function logIn() {
  return notConnected
}

export async function logOut() {
  return notConnected
}

// card = { nickname, favourite }
export async function saveCard(card) {
  void card // not used until a login service is connected
  return notConnected
}

export async function deleteAccount() {
  return notConnected
}
