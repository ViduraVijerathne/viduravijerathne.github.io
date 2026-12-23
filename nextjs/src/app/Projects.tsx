import { Gallery } from "./Gallery";
import { engineering, experiments, github, industrial, recent, type Project } from "./projectData";

function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="work-grid">
      {items.map((project) => (
        <article className="work-card" key={project.id} id={project.id}>
          <Gallery title={project.title} images={project.images} />
          <div className="work-copy">
            <span className="work-label">{project.category}</span>
            <h4>{project.title}</h4>
            <p>{project.description}</p>
            <ul aria-label="Technologies">
              {project.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {project.repo && (
              <a href={github + "/" + project.repo} aria-label={"View " + project.title + " on GitHub"}>
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects-section" aria-labelledby="work-title">
      <div className="work-wrap">
        <header className="work-heading">
          <h2 id="work-title">My Projects<span>.</span></h2>
          <nav aria-label="Project categories">
            <a href="#engineering">Engineering</a>
            <a href="#software-projects-section">Industrial Software</a>
            <a href="#recent">Recent</a>
            <a href="#opensource-projects-section">Tools</a>
          </nav>
        </header>
        <div id="engineering">
          <h3><span>01</span> Mechanical Engineering</h3>
          <ProjectGrid items={engineering} />
        </div>
        <div id="software-projects-section">
          <h3><span>02</span> Industrial Software</h3>
          <ProjectGrid items={industrial} />
        </div>
        <div id="recent">
          <h3><span>03</span> Recent Projects</h3>
          <ProjectGrid items={recent} />
        </div>
        <div id="opensource-projects-section">
          <h3><span>04</span> Tools &amp; Experiments</h3>
          <ProjectGrid items={experiments} />
        </div>
      </div>
    </section>
  );
}
