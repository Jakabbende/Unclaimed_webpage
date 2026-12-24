import { useState } from 'react'
import { Link } from 'react-router'
import { deleteAccount, logIn, logOut, register, saveCard } from '../account/auth.js'
import Barcode from '../components/Barcode.jsx'
import { usePageTitle } from '../components/usePageTitle.js'
import { site } from '../config/site.js'
import { allLuggage } from '../content/luggage.js'
import { pages } from '../content/pages.js'

// The buttons call the functions in src/account/auth.js.
// They are not connected to a login service yet, so they only show a message.
export default function Account() {
  usePageTitle(pages.account)
  const [nickname, setNickname] = useState('')
  const [favourite, setFavourite] = useState(allLuggage[0])
  const [message, setMessage] = useState({ door: '', card: '' })

  // Runs one of the account functions and shows its answer next to the button.
  async function run(place, action, value) {
    const answer = await action(value)
    setMessage({ door: '', card: '', [place]: answer.ok ? 'Done.' : answer.message })
  }

  return (
    <div className="band account">
      <section className="door" aria-labelledby="door-title">
        <p className="door-sign">Staff only</p>
        <h1 id="door-title">Staff entrance</h1>
        <p>Log in to get your staff card. You do not need an account to play or download.</p>
        {!site.account.ready && <p className="door-closed">Closed. The lock has not been installed yet.</p>}
        <div className="door-buttons">
          <button className="button" onClick={() => run('door', logIn)}>
            Log in with Google
          </button>
          <button className="button is-quiet" onClick={() => run('door', register)}>
            Register with Google
          </button>
        </div>
        <p className="message" role="status">
          {message.door}
        </p>
        <p className="small-note">
          You must be {site.account.minimumAge} or older to make an account. <Link to="/privacy">What we store</Link>
        </p>
      </section>

      <section className="card-side" aria-labelledby="card-title">
        <h2 id="card-title">{site.account.ready ? 'Your staff card' : 'What a staff card looks like'}</h2>

        <div className="staff-card">
          <p className="staff-card-head">Nullhaven Airport</p>
          <p className="staff-card-name">{nickname.trim() || 'Nobody yet'}</p>
          <dl>
            <div>
              <dt>Department</dt>
              <dd>Lost luggage, nights</dd>
            </div>
            <div>
              <dt>Favourite item</dt>
              <dd>{favourite}</dd>
            </div>
          </dl>
          <Barcode text={(nickname.trim() || 'Nobody yet') + favourite} />
          {!site.account.ready && (
            <span className="stamp" aria-hidden="true">
              Specimen
            </span>
          )}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault() // stops the browser from reloading the page
            run('card', saveCard, { nickname: nickname.trim(), favourite })
          }}
        >
          <label htmlFor="nickname">Nickname</label>
          <input
            id="nickname"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            maxLength={20}
            autoComplete="off"
            aria-describedby="nickname-help"
          />
          <p id="nickname-help" className="small-note">
            Up to 20 letters. Not your real name, please.
          </p>
          <label htmlFor="favourite">Favourite luggage</label>
          <select id="favourite" value={favourite} onChange={(event) => setFavourite(event.target.value)}>
            {allLuggage.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <div className="card-buttons">
            <button className="button" type="submit">
              Save card
            </button>
            <button className="button is-quiet" type="button" onClick={() => run('card', logOut)}>
              Log out
            </button>
            <button className="button is-danger" type="button" onClick={() => run('card', deleteAccount)}>
              Delete my account
            </button>
          </div>
          <p className="message" role="status">
            {message.card}
          </p>
        </form>
      </section>
    </div>
  )
}
