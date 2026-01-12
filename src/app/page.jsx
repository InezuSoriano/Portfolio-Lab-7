import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="heroDots" />
        <div className="heroSplit">
          <div className="heroLeft">
            <div className="heroKicker">Porfolio · Frontend</div>

            <h1 className="heroTitle">
              Frontend Developer <br />
              <strong>UX Specialist</strong>
            </h1>

            <p className="heroSubtitle">
              Hi! I'm Inezu. I create clean and accessible interfaces
              using my knowledge in UX, UI and coding skills. Nice to meet you!
            </p>

            <div className="heroActions">
              <Link className="btn btn-primary" href="/projects">
                projects
              </Link>
              <Link className="btn" href="/about">
                About me
              </Link>
            </div>

            <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span className="badge">UX/UI</span>
              <span className="badge">HTML/CSS</span>
              <span className="badge">React</span>
              <span className="badge">Next.js</span>
            </div>
          </div>

          <div className="heroRight">
            <div className="photoCard">
              <Image
                src="/images/yo.jpg"
                alt="Foto de perfil"
                width={720}
                height={720}
                style={{ width: "100%", height: "auto", borderRadius: 14 }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 20 }} className="grid grid-2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>A quick intro</h2>
          <p>
            I live in Malaga, Spain. I currently work at Ericsson as
            UX Specialist, sumerged in a high tech project.
          </p>
          <ul className="badges">
            <li className="badge">Design System</li>
            <li className="badge">UX Research</li>
            <li className="badge">User testing</li>
            <li className="badge">SEO & Marketing</li>
          </ul>
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Find me elsewhere</h2>
          <p>Chek my Social Media Links</p>

          <div className="iconGrid">
            <a
              className="iconBtn"
              href="https://www.behance.net/itsinezu"
              target="_blank"
              rel="noreferrer"
              aria-label="Behance"
            >
              <Image
                src="/images/icon-behance.svg"
                alt="Behance"
                width={20}
                height={20}
                className="iconImg"
              />
            </a>

            <a
              className="iconBtn"
              href="https://www.linkedin.com/in/InezuSoriano/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Image
                src="/images/icon-linkedin.svg"
                alt="Linkedin"
                width={20}
                height={20}
                className="iconImg"
              />
            </a>

            <a
              className="iconBtn"
              href="https://github.com/InezuSoriano"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
               <Image
                src="/images/icon-github.svg"
                alt="GitHub"
                width={20}
                height={20}
                className="iconImg"
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}