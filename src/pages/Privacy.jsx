import { usePageTitle } from '../components/usePageTitle.js'
import { pages } from '../content/pages.js'

// DRAFT, not legal advice. This text is true while the login is not connected.
// When a login service is added, this page must also say: what is stored
// (nickname, favourite item, date, and what the login service keeps), why,
// where, how to delete it, and who to ask (a contact address). Let somebody check it before login goes online.
export default function Privacy() {
  usePageTitle(pages.privacy)
  return (
    <div className="band privacy">
      <h1>Privacy</h1>
      <p className="lead">We lose luggage, not data. Mostly because we do not collect any.</p>

      <h2>What we store about you</h2>
      <p>Nothing. This website has no working accounts yet, no cookies of its own, no analytics and no advertising.</p>

      <h2>The staff entrance</h2>
      <p>
        You can see the log in page, but it is not connected. What you type on the staff card stays on your screen and is gone when you leave
        the page. This page will be updated before accounts open.
      </p>

      <h2>The company that hosts the site</h2>
      <p>
        The site is made to run on GitHub Pages. GitHub keeps a log of visitors’ IP addresses for security. An IP address is the number your
        internet connection uses. We cannot see that log.
      </p>

      <h2>Videos</h2>
      <p>When there is a trailer, it will come from YouTube. It loads only after you click on it, so YouTube learns nothing before that.</p>
    </div>
  )
}
