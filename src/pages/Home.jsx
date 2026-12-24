import { Link } from 'react-router'
import Barcode from '../components/Barcode.jsx'
import DepartureBoard from '../components/DepartureBoard.jsx'
import FlapText from '../components/FlapText.jsx'
import LightSwitches from '../components/LightSwitches.jsx'
import Picture from '../components/Picture.jsx'
import TrailerSlot from '../components/TrailerSlot.jsx'
import { usePageTitle } from '../components/usePageTitle.js'
import { downloadReady } from '../config/site.js'
import { inOurCare } from '../content/luggage.js'
import { monsters } from '../content/monsters.js'
import { pages } from '../content/pages.js'
import heroOfficer from '../assets/images/hero-officer.webp'
import lineup from '../assets/images/lineup.webp'
import horz from '../assets/images/planet-horz.webp'
import mirh from '../assets/images/planet-mirh.webp'
import zor from '../assets/images/planet-zor.webp'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-picture">
        <Picture
          eager
          src={heroOfficer}
          width={1240}
          height={960}
          alt="A dark airport hall. A very tall customs officer with no visible eyes raises a red stamp that says DENIED."
        />
      </div>
      <div className="hero-text">
        <p className="hero-place">Nullhaven Airport, night shift</p>
        <FlapText text="Unclaimed" className="hero-logo" />
        <h1>Lost luggage. Still breathing.</h1>
        <p>
          You work nights at an airport that should be closed. Find the living luggage in the dark, carry it to the claim desk, and hand it
          back to whatever comes to collect it.
        </p>
        <p className="hero-status">A free co-op horror comedy. In development.</p>
        {downloadReady ? (
          <Link className="button" to="/download">
            Download free
          </Link>
        ) : (
          <Link className="button" to="/tutorial">
            How to survive a shift
          </Link>
        )}
      </div>
    </section>
  )
}

function YourJob() {
  return (
    <section className="band job" aria-labelledby="job-title">
      <div className="job-steps">
        <h2 id="job-title">Your job tonight</h2>
        <ol>
          <li>
            <h3>Read the claim.</h3>
            <p>“It ate my passport. I would like both of them back.”</p>
          </li>
          <li>
            <h3>Find what it means.</h3>
            <p>It is dark. Some of the luggage walks.</p>
          </li>
          <li>
            <h3>Carry it to the desk.</h3>
            <p>Do not run. Somebody is checking.</p>
          </li>
          <li>
            <h3>Drop it in the marked zone.</h3>
            <p>Right item: the owner is pleased. Wrong item: “That is not mine.” You lose 100 points.</p>
          </li>
        </ol>
      </div>
      <div className="receipt">
        <p className="receipt-head">Lost luggage service</p>
        <p className="receipt-title">Nullhaven Airport</p>
        <dl>
          <div>
            <dt>Starting points</dt>
            <dd>10,000</dd>
          </div>
          <div>
            <dt>Time 5:00, 20 points a second</dt>
            <dd>−6,000</dd>
          </div>
          <div>
            <dt>Wrong items: 1</dt>
            <dd>−100</dd>
          </div>
          <div className="receipt-total">
            <dt>Points</dt>
            <dd>3,900</dd>
          </div>
        </dl>
        <Barcode text="Nullhaven Airport" />
        <p>An example. There is no time limit, only disappointment.</p>
        <span className="stamp" aria-hidden="true">Cleared</span>
      </div>
      <p className="job-end">Four right returns and you may go home. Home is cancelled.</p>
    </section>
  )
}

function InOurCare() {
  return (
    <section className="care" aria-labelledby="care-title">
      <h2 id="care-title">Items currently in our care</h2>
      {/* tabIndex makes it possible to scroll the belt with the arrow keys. */}
      <div className="belt" tabIndex={0} role="region" aria-labelledby="care-title">
        <ul>
          {inOurCare.map((item) => (
            <li key={item.name} className="tag">
              <Picture src={item.image} width={480} height={360} alt={item.name} />
              <h3>{item.name}</h3>
              <blockquote>“{item.quote}”</blockquote>
              <Barcode text={item.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Chair() {
  return (
    <section className="band chair" aria-labelledby="chair-title">
      <div className="chair-text">
        <h2 id="chair-title">One of you gets a chair</h2>
        <p>
          One player can sit in the control room with the cameras, the doors and the big lights. Everyone else is out there with a flashlight
          and a walkie-talkie.
        </p>
        <p>Three lights are fine. Four lights, and nobody has any.</p>
      </div>
      <LightSwitches />
    </section>
  )
}

function Colleagues() {
  return (
    <section className="colleagues" aria-labelledby="colleagues-title">
      <h2 id="colleagues-title">Your colleagues</h2>
      <Picture
        className="lineup"
        src={lineup}
        width={1800}
        height={590}
        alt="All five monsters in a row against a stained wall."
      />
      <ul>
        {monsters.map((monster) => (
          <li key={monster.id}>
            {/* Only on phones: the group picture is too small there. */}
            <Picture {...monster.image} alt="" />
            <h3>
              <Link to={`/tutorial#${monster.id}`}>{monster.name}</Link>
            </h3>
            <p>{monster.line}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const planets = [
  { name: 'Horz', image: horz, text: 'Dark horror. Nullhaven Airport is here, and it is open.', alt: 'A grey concrete planet with a runway around it and suitcases on a belt.' },
  { name: 'Mirh', image: mirh, text: 'Magic. You can look at it from the menu. Not further.', alt: 'A green and purple planet, cracked open, with bone hands around a suitcase.' },
  { name: 'Zor', image: zor, text: 'Flat, and see-through. Also only from the menu.', alt: 'A flat disc like an airport X-ray, with a blue skull in the middle.' },
]

function Today() {
  return (
    <section className="band today" aria-labelledby="today-title">
      <div className="today-text">
        <h2 id="today-title">Where the game is today</h2>
        <p>
          Nullhaven Airport is built and can be played by one person on our own computer. Playing online with friends is planned, and so are
          more places to visit.
        </p>
        <p>The game will be free. When there is something to download, it will be on this site.</p>
      </div>
      <ul className="planets">
        {planets.map((planet) => (
          <li key={planet.name}>
            <Picture src={planet.image} width={900} height={784} alt={planet.alt} />
            <h3>{planet.name}</h3>
            <p>{planet.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
  usePageTitle(pages.home)
  return (
    <>
      <Hero />
      <DepartureBoard />
      <TrailerSlot />
      <YourJob />
      <InOurCare />
      <Chair />
      <Colleagues />
      <Today />
    </>
  )
}
