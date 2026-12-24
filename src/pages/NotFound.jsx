import { Link } from 'react-router'
import Picture from '../components/Picture.jsx'
import { usePageTitle } from '../components/usePageTitle.js'
import { notFound } from '../content/pages.js'
import bundle from '../assets/images/luggage-wrapped-bundle.webp'

export default function NotFound() {
  usePageTitle(notFound)
  return (
    <div className="band not-found">
      <div>
        <h1>This page is unclaimed.</h1>
        <p>Nobody has come to collect it. Please do not touch it.</p>
        <Link className="button" to="/">
          Back to the arrivals hall
        </Link>
      </div>
      <Picture eager src={bundle} width={480} height={360} alt="A long bundle, wrapped in cloth and tied with belts, lies on the floor." />
    </div>
  )
}
