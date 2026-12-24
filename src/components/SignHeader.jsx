import { Link, NavLink } from 'react-router'
import FlapText from './FlapText.jsx'

export default function SignHeader() {
  return (
    <header className="sign-header">
      <Link to="/" className="sign-logo" aria-label="Unclaimed, start page">
        <FlapText text="Unclaimed" />
      </Link>
      <nav aria-label="Main">
        <NavLink to="/tutorial">
          <span className="gate" aria-hidden="true">A</span> How to play
        </NavLink>
        <NavLink to="/download">
          <span className="gate" aria-hidden="true">B</span> Download
        </NavLink>
        <NavLink to="/account" className="staff-link">
          Log in
        </NavLink>
      </nav>
    </header>
  )
}
