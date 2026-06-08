function readRequiredValue(formData: FormData, fieldName: string) {
  return String(formData.get(fieldName) ?? "").trim();
}

export function createContactMailtoUrl(recipient: string, formData: FormData) {
  const name = readRequiredValue(formData, "name");
  const email = readRequiredValue(formData, "email");
  const message = readRequiredValue(formData, "message");
  const requestType = readRequiredValue(formData, "projectType") || "Projet web";
  const subject = encodeURIComponent(`Contact portfolio - ${requestType}`);
  const body = encodeURIComponent(
    `${message}\n\nType: ${requestType}\nContact: ${name} <${email}>`,
  );

  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
