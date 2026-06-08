import { ReferenceCard } from "../components/ReferenceCard";
import { professionalReferences } from "../content/references";
import { PageHero } from "../components/PageHero";

export function ExperiencePage() {
  return (
    <div className="experience-page">
      <PageHero
        eyebrow="Mon parcours"
        title="De la relation client au développement web."
        description="Après plusieurs années dans la location de voitures, j'ai choisi de construire un métier plus stimulant, concret et durable."
      />

      <section className="section">
        <div className="container experience-story">
          <p className="eyebrow">Mon histoire</p>
          <h2>Une reconversion portée par l'envie de progresser.</h2>
          <p>
            Mon parcours m'a appris à travailler avec différents interlocuteurs, à assurer un suivi
            rigoureux et à maintenir une véritable qualité de relation client.
          </p>
          <p>
            Cette expérience m'a donné des bases solides en communication, en travail d'équipe et en
            sens du service, des qualités importantes dans un environnement professionnel.
          </p>
          <blockquote>
            Je souhaite aujourd'hui mettre ces qualités humaines au service de projets web concrets
            et continuer à développer mes compétences techniques.
          </blockquote>
        </div>
      </section>

      <section className="section references-section" aria-labelledby="references-title">
        <div className="container section-heading">
          <p className="eyebrow">Références</p>
          <h2 id="references-title">Personnes pouvant parler de mon parcours.</h2>
          <p>Références professionnelles et pédagogiques disponibles pour un contact direct.</p>
        </div>

        <div className="container references-grid">
          {professionalReferences.map((reference) => (
            <ReferenceCard key={reference.name} reference={reference} />
          ))}
        </div>
      </section>
    </div>
  );
}
