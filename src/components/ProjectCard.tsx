import {
  Boxes,
  Clapperboard,
  ExternalLink,
  FolderCode,
  MessageCircle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { PortfolioProject, ProjectIconName } from "../content/projects";

const PROJECT_ICONS: Record<ProjectIconName, LucideIcon> = {
  movies: Clapperboard,
  portfolio: Boxes,
  quiz: Sparkles,
  social: MessageCircle,
};

type ProjectCardProps = {
  project: PortfolioProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const ProjectIcon = PROJECT_ICONS[project.icon];
  const cardClassName = [
    "project-card",
    `project-tone-${project.visualTone}`,
    project.featured ? "project-featured" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClassName}>
      <div className="project-visual" aria-hidden="true">
        <div className="project-preview">
          <div className="preview-toolbar">
            <span />
            <span />
            <span />
          </div>
          <div className="preview-content">
            <div className="project-visual-icon">
              <ProjectIcon />
            </div>
            <div>
              <small>{project.category}</small>
              <strong>{project.visual}</strong>
            </div>
          </div>
          <div className="preview-lines">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <div className="project-body">
        <p className="project-type">{project.type}</p>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>

        <ul className="project-points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="tags" aria-label={`Technologies de ${project.title}`}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-links">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Découvrir le projet
              <ExternalLink aria-hidden="true" />
            </a>
          ) : (
            <span className="project-local">
              <FolderCode aria-hidden="true" />
              Projet disponible sur demande
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
