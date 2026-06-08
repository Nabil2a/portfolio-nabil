import { stackCategories } from "../content/stack";
import { PageHero } from "../components/PageHero";

export function StackPage() {
  return (
    <>
      <PageHero
        eyebrow="Compétences"
        title="Frontend, backend, base de données et outils."
        description="Les technologies et pratiques que j'utilise pour construire des interfaces et des applications web complètes."
      />

      <section className="section">
        <div className="container stack-grid">
          {stackCategories.map((category) => (
            <article className="stack-card" key={category.title}>
              <span className="stack-icon" aria-hidden="true">
                {category.code}
              </span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <ul className="stack-list">
                {category.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
