import { AccessibilityPage } from "../pages/AccessibilityPage";
import { ContactPage } from "../pages/ContactPage";
import { ExperiencePage } from "../pages/ExperiencePage";
import { HomePage } from "../pages/HomePage";
import { ProjectsPage } from "../pages/ProjectsPage";
import { StackPage } from "../pages/StackPage";
import type { Navigate, RoutePath } from "../routing";

type PortfolioRoutesProps = {
  currentPath: RoutePath;
  navigate: Navigate;
};

export function PortfolioRoutes({ currentPath, navigate }: PortfolioRoutesProps) {
  switch (currentPath) {
    case "/stack":
      return <StackPage />;
    case "/projets":
      return <ProjectsPage />;
    case "/experience":
      return <ExperiencePage />;
    case "/accessibilite":
      return <AccessibilityPage navigate={navigate} />;
    case "/contact":
      return <ContactPage />;
    default:
      return <HomePage navigate={navigate} />;
  }
}
