import Keys from '../components/Keys.jsx'
import Picture from '../components/Picture.jsx'
import { usePageTitle } from '../components/usePageTitle.js'
import { controlRoomKeys, controls } from '../content/controls.js'
import { items } from '../content/items.js'
import { difficult } from '../content/luggage.js'
import { monsters } from '../content/monsters.js'
import { pages } from '../content/pages.js'
import claimDesk from '../assets/images/claim-desk.webp'
import plan from '../assets/images/evacuation-plan.webp'

const signs = [
  { id: 'first-shift', name: 'Your first shift' },
  { id: 'controls', name: 'Controls' },
  { id: 'control-room', name: 'Control room' },
  { id: 'monsters', name: 'Who works here' },
  { id: 'luggage', name: 'Difficult luggage' },
  { id: 'items', name: 'Useful items' },
]

function KeyList({ list }) {
  return (
    <dl className="key-list">
      {list.map((row) => (
        <div key={row.action}>
          <dt>
            <Keys keys={row.keys} join={row.join} note={row.note} />
          </dt>
          <dd>{row.action}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Tutorial() {
  usePageTitle(pages.tutorial)
  return (
    <div className="tutorial">
      <header className="page-head">
        <h1>How to survive a shift</h1>
        <p>Read this before you start. Nobody read it to the last person.</p>
        <nav className="signs" aria-label="On this page">
          {signs.map((sign) => (
            <a key={sign.id} href={`#${sign.id}`}>
              {sign.name} <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
      </header>

      <section id="first-shift" className="band split" aria-labelledby="first-shift-title">
        <div>
          <h2 id="first-shift-title">Your first shift</h2>
          <p>
            Return four items to finish your shift. Nobody will throw you out for being slow, but the airport counts: you start with 10,000
            points and lose 20 every second.
          </p>
          <ol className="steps">
            <li>The claim is in the top left corner. It never tells you the name of the item, only what the owner thinks of it.</li>
            <li>
              Search the airport with your flashlight. Look at an item and press <kbd>E</kbd> to pick it up.
            </li>
            <li>Walk back to the claim desk. Look for the sign RETURN LUGGAGE HERE.</li>
            <li>
              Press <kbd>E</kbd> to drop it inside the yellow line. A wrong item costs 100 points.
            </li>
          </ol>
        </div>
        <figure>
          <Picture
            src={claimDesk}
            width={960}
            height={540}
            alt="The claim desk in the dark. A glowing sign says RETURN LUGGAGE HERE, and a yellow line on the floor marks the zone DROP BAGS."
          />
          <figcaption>The claim desk. Inside the yellow line, please.</figcaption>
        </figure>
      </section>

      <section id="controls" className="band keys-band" aria-labelledby="controls-title">
        <h2 id="controls-title">Controls</h2>
        <KeyList list={controls} />
        <p className="small-note">All keys can be changed in the settings.</p>
      </section>

      <section id="control-room" className="band keys-band is-green" aria-labelledby="control-room-title">
        <h2 id="control-room-title">Control room</h2>
        <KeyList list={controlRoomKeys} />
        <p>Only three big lights at once. The fourth one switches off everything.</p>
      </section>

      <section id="monsters" className="band" aria-labelledby="monsters-title">
        <h2 id="monsters-title">Who works here</h2>
        <div className="files">
          {monsters.map((monster) => (
            <article key={monster.id} id={monster.id} className="file">
              <Picture {...monster.image} alt={monster.alt} />
              <div className="file-paper">
                <h3>{monster.name}</h3>
                <p className="file-slogan">{monster.slogan}</p>
                <h4>What it does</h4>
                <p>{monster.does}</p>
                <h4>What you do</h4>
                <p>{monster.rule}</p>
                <span className="stamp" aria-hidden="true">
                  {monster.stamp}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="luggage" className="band" aria-labelledby="luggage-title">
        <h2 id="luggage-title">Difficult luggage</h2>
        <ul className="difficult">
          {difficult.map((item) => (
            <li key={item.name}>
              <div className="difficult-pictures">
                {item.images.map((image) => (
                  <Picture key={image} src={image} width={480} height={360} alt="" />
                ))}
              </div>
              <div>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="items" className="band items-band" aria-labelledby="items-title">
        <div className="split">
          <div>
            <h2 id="items-title">Useful items</h2>
            <p>
              You can carry two at a time, next to the luggage. Five are hidden somewhere new every round, and the map is always one of them.
            </p>
          </div>
          <Picture
            src={plan}
            width={1000}
            height={694}
            alt="The Evacuation Plan in the game: a paper map with every room of Nullhaven, and a red arrow with the words “you are here”."
          />
        </div>
        <table className="items-table">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">What it does</th>
              <th scope="col">The catch</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.name}>
                <th scope="row">
                  <Picture src={item.image} width={300} height={320} alt="" />
                  {item.name}
                </th>
                <td data-label="What it does">{item.does}</td>
                <td data-label="The catch">{item.but}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
