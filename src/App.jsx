import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer.jsx'
import SignHeader from './components/SignHeader.jsx'
import Account from './pages/Account.jsx'
import Download from './pages/Download.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Privacy from './pages/Privacy.jsx'
import Tutorial from './pages/Tutorial.jsx'

export default function App() {
  const main = useRef(null)
  const { pathname, hash } = useLocation()
  const lastPath = useRef(pathname)

  // React changes the page without reloading it, so the browser does not scroll
  // by itself. We do it here: to the part after # in the address, or to the top.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)

    // After changing page, keyboard and screen reader users start at the new content.
    if (lastPath.current !== pathname) main.current?.focus({ preventScroll: true })
    lastPath.current = pathname
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to the content
      </a>
      <SignHeader />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tutorial" element={<Tutorial />} />
          <Route path="/download" element={<Download />} />
          <Route path="/account" element={<Account />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
