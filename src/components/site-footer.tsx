import { CONTACT_EMAIL, identity, socials } from "@/data/site"

// The footer is pinned behind the page and uncovered as the content scrolls away (see .curtain in globals.css).
export default function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="curtain" aria-label="Site footer">
      <div className="curtain-inner">
        <div className="classic-width">
          <p className="eyebrow">Mission complete</p>
          <p className="display curtain-title">Thanks for stopping by.</p>
          <p>{identity.status}</p>
          <nav aria-label="Footer">
            <ul className="curtain-links">
              <li>
                <a href={"mailto:" + CONTACT_EMAIL}>Email</a>
              </li>
              <li>
                <a href={socials[1].url} target="_blank" rel="noopener noreferrer">
                  LinkedIn<span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a href={socials[0].url} target="_blank" rel="noopener noreferrer">
                  GitHub<span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a href="#intro">Back to top</a>
              </li>
            </ul>
          </nav>
          <p className="curtain-fine">
            © {year} Timothy Lee Yung Yau · Built with Next.js, Tailwind CSS and Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
