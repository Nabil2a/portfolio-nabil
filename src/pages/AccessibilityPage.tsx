import { ArrowRight, Check, Eye, HandHeart, ShieldCheck } from "lucide-react";
import { inclusivePrinciples } from "../content/accessibility";
import type { Navigate } from "../routing";
import { AppLink } from "../components/AppLink";
import { PageHero } from "../components/PageHero";

export function AccessibilityPage({ navigate }: { navigate: Navigate }) {
  const icons = [ShieldCheck, Eye, HandHeart, Check];

  return (
    <>
      <PageHero
        eyebrow="Design inclusif"
        title="Un portfolio moderne, lisible et accessible."
        description="Une belle interface doit rester confortable, compréhensible et utilisable pour des personnes avec des usages différents."
      />

      <section className="section">
        <div className="container inclusive-intro">
          <div>
            <p className="eyebrow">Approche</p>
            <h2>Des choix visibles dans le produit.</h2>
          </div>
          <p>
            Le design privilégie les contrastes, les libellés explicites, les zones cliquables
            confortables, la navigation clavier et un mode sombre stable.
          </p>
        </div>

        <div className="container inclusive-grid">
          {inclusivePrinciples.map((principle, index) => {
            const Icon = icons[index] ?? Check;

            return (
              <article className="inclusive-card" key={principle.title}>
                <span className="inclusive-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
                <ul>
                  {principle.checks.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section-band">
        <div className="container cta-band">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Besoin d'une interface plus inclusive ?</h2>
            <p>Je peux participer à une intégration responsive et accessible.</p>
          </div>
          <AppLink className="button button-primary" href="/contact" navigate={navigate}>
            Me contacter
            <ArrowRight aria-hidden="true" />
          </AppLink>
        </div>
      </section>
    </>
  );
}
