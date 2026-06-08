import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../content/projects";
import { PageHero } from "../components/PageHero";

export function ProjectsPage() {
  return (
    <div className="projects-page">
      <PageHero
        eyebrow="Projets"
        title="Mes réalisations web"
        description="Des expériences concrètes où je transforme une idée en interface claire, accessible et fonctionnelle."
      />

      <section className="section projects-section">
        <div className="container project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
