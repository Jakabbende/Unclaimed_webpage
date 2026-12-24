import { Link } from 'react-router'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-warning">Contains blood, jump scares and disappointing customer service.</p>
      <div className="footer-row">
        <nav aria-label="Footer">
          <Link to="/tutorial">How to play</Link>
          <Link to="/download">Download</Link>
          <Link to="/account">Staff entrance</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <p>Unclaimed is a hobby project and is not connected to any real airport.</p>
      </div>
    </footer>
  )
}
