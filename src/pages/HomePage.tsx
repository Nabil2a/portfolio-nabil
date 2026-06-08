import { ArrowRight, Download } from "lucide-react";
import heroWorkspace from "../assets/hero-workspace.png";
import { profile } from "../profile";
import type { Navigate } from "../routing";
import { AppLink } from "../components/AppLink";

type HomePageProps = {
  navigate: Navigate;
};

export function HomePage({ navigate }: HomePageProps) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <img src={heroWorkspace} alt="" />
        </div>
        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content">
          <p className="eyebrow">{profile.role}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-lede">
            Développeur web issu d'une reconversion, formé à la Wild Code School, avec une
            expérience dans la réalisation de projets full stack. Motivé et rapidement
            opérationnel, j'ai aujourd'hui envie d'apporter ma contribution à des projets
            techniques concrets qui ont du sens.
          </p>
          <p className="availability">{profile.availability}</p>
          <div className="hero-actions" aria-label="Actions principales">
            <AppLink className="button button-primary" href="/projets" navigate={navigate}>
              Voir mes projets
              <ArrowRight aria-hidden="true" />
            </AppLink>
            <a className="button button-secondary" href={profile.cvUrl} target="_blank" rel="noreferrer">
              Mon CV
              <Download aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

    </>
  );
}
