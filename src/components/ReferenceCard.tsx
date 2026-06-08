import { ExternalLink, Mail } from "lucide-react";
import type { ProfessionalReference } from "../content/references";

type ReferenceCardProps = {
  reference: ProfessionalReference;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((namePart) => namePart[0])
    .join("");
}

export function ReferenceCard({ reference }: ReferenceCardProps) {
  const isEmailContact = reference.contactUrl.startsWith("mailto:");
  const ContactIcon = isEmailContact ? Mail : ExternalLink;

  return (
    <article className="reference-card">
      <div className="reference-monogram" aria-hidden="true">
        {getInitials(reference.name)}
      </div>
      <div>
        <h3>{reference.name}</h3>
        <p>{reference.role}</p>
        <strong>{reference.organization}</strong>
      </div>
      <a
        href={reference.contactUrl}
        target={isEmailContact ? undefined : "_blank"}
        rel={isEmailContact ? undefined : "noreferrer"}
      >
        {reference.contactLabel}
        <ContactIcon aria-hidden="true" />
      </a>
    </article>
  );
}
