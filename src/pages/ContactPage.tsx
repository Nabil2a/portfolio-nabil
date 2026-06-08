import { useState, type FormEvent } from "react";
import { Check, Clipboard, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { profile } from "../profile";
import { createContactMailtoUrl } from "../utils/contact";
import { PageHero } from "../components/PageHero";

export function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState<string | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.contactEmail}`;
    }
  }

  function submitContactForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setFormStatus("Votre client email va s'ouvrir avec le message préparé.");
    window.location.href = createContactMailtoUrl(
      profile.contactEmail,
      new FormData(event.currentTarget),
    );
  }

  return (
    <>
      <PageHero
        title="Parlons d'une opportunité ou d'un projet."
        description="Je suis disponible pour une alternance, un CDI ou une mission web."
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="section-heading align-left">
            <p className="eyebrow">Coordonnées</p>
            <div className="contact-links">
              <span className="contact-location">
                <MapPin aria-hidden="true" />
                {profile.location}
              </span>
              <a href={`mailto:${profile.contactEmail}`}>
                <Mail aria-hidden="true" />
                {profile.contactEmail}
              </a>
              <button type="button" onClick={copyEmail}>
                {copiedEmail ? <Check aria-hidden="true" /> : <Clipboard aria-hidden="true" />}
                {copiedEmail ? "Email copié" : "Copier l'email"}
              </button>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                <Github aria-hidden="true" />
                GitHub
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                <Linkedin aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={submitContactForm}>
            <label>
              Nom ou organisation
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
              Type de demande
              <select name="projectType">
                <option>Opportunité professionnelle</option>
                <option>Application full stack</option>
                <option>Site web</option>
                <option>API backend</option>
                <option>Refonte frontend</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required />
            </label>
            <button className="button button-primary" type="submit">
              Préparer l'email
              <Send aria-hidden="true" />
            </button>
            {formStatus && (
              <p className="form-status" role="status">
                {formStatus}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
