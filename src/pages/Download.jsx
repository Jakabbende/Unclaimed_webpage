import { Link } from 'react-router'
import Barcode from '../components/Barcode.jsx'
import { usePageTitle } from '../components/usePageTitle.js'
import { downloadReady, site } from '../config/site.js'
import { pages } from '../content/pages.js'

const { url, version, date, size, system } = site.download

export default function Download() {
  usePageTitle(pages.download)
  return (
    <div className="band download">
      <article className="pass">
        <div className="pass-main">
          <p className="pass-head">Boarding pass</p>
          <h1>{downloadReady ? 'Download Unclaimed' : 'Delayed'}</h1>
          {downloadReady ? (
            <p>Free, and without an account.</p>
          ) : (
            <p>There is nothing to download yet. When the first version is ready, it will be here, free, without an account.</p>
          )}
          <dl>
            <div>
              <dt>From</dt>
              <dd>Your home</dd>
            </div>
            <div>
              <dt>To</dt>
              <dd>Nullhaven</dd>
            </div>
            <div>
              <dt>Return</dt>
              <dd>Cancelled</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>Free</dd>
            </div>
            {downloadReady && (
              <>
                <div>
                  <dt>Version</dt>
                  <dd>{version}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{date}</dd>
                </div>
                <div>
                  <dt>File size</dt>
                  <dd>{size}</dd>
                </div>
                <div>
                  <dt>System</dt>
                  <dd>{system}</dd>
                </div>
              </>
            )}
          </dl>
          {!downloadReady && (
            <span className="stamp" aria-hidden="true">
              Not yet
            </span>
          )}
        </div>
        <div className="pass-stub">
          <Barcode text="Unclaimed boarding" />
          {downloadReady ? (
            <a className="button" href={url}>
              Download for {system}
            </a>
          ) : (
            <Link className="button" to="/tutorial">
              Read the rules first
            </Link>
          )}
        </div>
      </article>

      {downloadReady && (
        <section className="install" aria-labelledby="install-title">
          <h2 id="install-title">After the download</h2>
          <ol className="steps">
            <li>Find the zip in your Downloads folder.</li>
            <li>Right-click it and choose Extract All.</li>
            <li>Open Unclaimed.exe.</li>
          </ol>
          <p>
            Windows may warn you about an unknown publisher. Small free games are often not signed, because a signature costs money. Only run
            a copy that you got from the links on this site.
          </p>
        </section>
      )}
    </div>
  )
}
