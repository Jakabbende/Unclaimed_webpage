import { Link } from 'react-router'
import { downloadReady, site, trailerReady } from '../config/site.js'
import FlapText from './FlapText.jsx'

// The status words come from src/config/site.js, so the board is never wrong.
const rows = [
  { name: 'How to play', to: '/tutorial', status: 'Boarding', good: true },
  { name: 'Trailer', to: '/#trailer', status: trailerReady ? 'Boarding' : 'Delayed', good: trailerReady },
  { name: 'Download', to: '/download', status: downloadReady ? 'Boarding' : 'Delayed', good: downloadReady },
  { name: 'Staff entrance', to: '/account', status: site.account.ready ? 'Open' : 'Closed', good: site.account.ready },
  { name: 'Home', status: 'Cancelled' }, // a joke, so it is not a link
]

const longest = Math.max(...rows.map((row) => row.name.length))

function Row({ row }) {
  const content = (
    <>
      <span className="board-time" aria-hidden="true">0:00</span>
      <FlapText text={row.name} cells={longest} />
      <span className={row.good ? 'board-status is-good' : 'board-status'}>
        <span className="visually-hidden">, status: </span>
        {row.status}
      </span>
    </>
  )
  return row.to ? (
    <Link className="board-row" to={row.to}>
      {content}
    </Link>
  ) : (
    <div className="board-row">{content}</div>
  )
}

export default function DepartureBoard() {
  return (
    <section className="board" aria-labelledby="board-title">
      <div className="board-head">
        <h2 id="board-title">Departures</h2>
        <p>All times are 0:00. They have been for a while.</p>
      </div>
      <ul>
        {rows.map((row) => (
          <li key={row.name}>
            <Row row={row} />
          </li>
        ))}
      </ul>
    </section>
  )
}
