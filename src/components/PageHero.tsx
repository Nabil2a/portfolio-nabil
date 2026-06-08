type PageHeroProps = {
  description: string;
  eyebrow?: string;
  title: string;
};

export function PageHero({ description, eyebrow, title }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
