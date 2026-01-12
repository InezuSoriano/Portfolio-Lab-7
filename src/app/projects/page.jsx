import Image from "next/image";
import { projects } from "../data/projects";

export const metadata = {
  title: "Proyectos | Mi Porfolio",
  description: "Mis últimos proyectos: apps, webs y diseño UI.",
};

export default function ProjectsPage() {
  return (
    <>
      <h1 className="sectionTitle">My Projects</h1>
      <p className="sectionSubtitle">
        A selection of web design, UI and App Design Projects.
      </p>

      <section className="projectsGrid">
        {projects.map((p) => (
          <article key={p.slug} className="projectCard">
            <div className="projectThumb">
              <Image
                src={p.image}
                alt={`Captura de ${p.title}`}
                fill
                sizes="(max-width: 720px) 100vw, (max-width: 1050px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
                priority={false}
              />
            </div>

            <div className="projectBody">
              <h2 className="projectTitle">{p.title}</h2>
              <p className="projectDesc">{p.description}</p>

              <ul className="badges">
                {p.tags.map((t) => (
                  <li className="badge" key={t}>
                    {t}
                  </li>
                ))}
              </ul>

              <div className="projectMeta">
                <div className="projectLinks">
                  {p.demoUrl ? (
                    <a className="btn btn-primary" href={p.demoUrl} target="_blank" rel="noreferrer">
                      Demo
                    </a>
                  ) : null}

                  {p.repoUrl ? (
                    <a className="btn" href={p.repoUrl} target="_blank" rel="noreferrer">
                      Código
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
