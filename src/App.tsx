import ContributorForm from "./ContributorForm";
import { getApplicationUrl } from "./config/formstr";

const source = "https://github.com/0xRivers/orange-pill-show";
const pillars = [
  [
    "01",
    "Create without permission.",
    "Original art. Unexpected conversations. Education that opens doors. A home for people with something to say.",
  ],
  [
    "02",
    "Own your signal.",
    "Your Nostr identity stays yours. Independent relays and replicated media keep culture moving beyond any one platform.",
  ],
  [
    "03",
    "Value flows both ways.",
    "Direct support in sats, transparent creator splits and funded community rewards. Built around participation.",
  ],
];
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <a className="brand" href="#" aria-label="Orange Pill Show home">
          <img
            width="1774"
            height="887"
            className="brand-logo"
            src={`${import.meta.env.BASE_URL}brand/orange-pill-show-transparent.png`}
            alt="Orange Pill Show"
          />
        </a>
        <nav aria-label="Main navigation">
          <a href="#vision">The vision</a>
          <a href="#creators">For creators</a>
          <a className="source-link" href={source}>
            Build with us <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="eyebrow">
            <span className="dot" /> INDEPENDENT BY DESIGN / EST. 2026
          </div>
          <h1 id="hero-title">
            CULTURE.
            <br />
            WITHOUT
            <br />
            <span>GATEKEEPERS.</span>
          </h1>
          <div className="hero-bottom">
            <p>
              A new media network for curious minds.
              <br />
              Powered by people, Bitcoin and Nostr.
              <br />
              Made for human flourishing.
            </p>
            <a className="button" href="#creators">
              Find your place <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="orbit" aria-hidden="true">
            <div className="orbit-inner">
              OPS
              <span>
                TRANSMIT
                <br />
                SOMETHING GOOD.
              </span>
            </div>
          </div>
        </section>
        <div className="ticker" aria-label="Our principles">
          OPEN SOURCE <span>✳</span> OPEN CULTURE <span>✳</span> OPEN MONEY{" "}
          <span>✳</span> HUMAN FIRST <span>✳</span>
        </div>
        <section id="vision" className="vision">
          <div className="section-label">THE SIGNAL / 001</div>
          <h2>
            More voices.
            <br />
            Better possibilities.
          </h2>
          <p className="intro">
            Culture belongs to the people who make it. We’re building the tools
            to create, share and support it — together.
          </p>
          <div className="pillars">
            {pillars.map(([number, title, body]) => (
              <article key={number}>
                <span className="number">{number} /</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="creators" className="creators">
          <div>
            <div className="section-label">THE NEXT CHAPTER / 002</div>
            <h2>
              Bring your
              <br />
              <em>originals.</em>
            </h2>
          </div>
          <div>
            <p>
              Artists, educators, filmmakers, musicians and independent
              thinkers: help shape what comes next.
            </p>
            <p className="status">
              {getApplicationUrl()
                ? "Contributor applications are open. Artwork submissions are in development."
                : "Creator applications and artwork submissions are in development. Applications are not open yet."}
            </p>
            <a className="button light" href="#join">
              Help build the network <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <ContributorForm />
        <section className="horizon">
          <div className="section-label">ON THE HORIZON</div>
          <h2>A network worth participating in.</h2>
          <div className="horizon-grid">
            <p>
              <strong>Creator-owned media</strong>Applications, original artwork
              and an editorial Studio.
            </p>
            <p>
              <strong>A circular creative economy</strong>Configurable zap
              splits and funded fan rewards.
            </p>
            <p>
              <strong>Advertising on Bitcoin time</strong>Block-based
              placements, independent of programming.
            </p>
          </div>
          <a href={`${source}/blob/main/ROADMAP.md`}>
            Explore the roadmap <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <footer>
        <a className="brand" href="#">
          <img
            width="1774"
            height="887"
            className="brand-logo"
            src={`${import.meta.env.BASE_URL}brand/orange-pill-show-transparent.png`}
            alt="Orange Pill Show"
          />
        </a>
        <p>THE SHOW MUST GO ON</p>
        <a href={source}>Source code · GitHub mirror ↗</a>
        <small>
          Genesis build · Nostr / Blossom / Bitcoin · No platform owns the
          signal.
        </small>
      </footer>
    </>
  );
}
