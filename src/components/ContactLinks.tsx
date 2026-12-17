import { contact } from "@/data/content";

export function ContactLinks() {
  return (
    <ul className="space-y-1 text-sm text-muted leading-relaxed">
      {contact.address && <li>{contact.address}</li>}
      {contact.email && (
        <li>
          <a href={`mailto:${contact.email}`} className="no-underline hover:no-underline">
            {contact.email}
          </a>
        </li>
      )}
      {contact.phone && (
        <li>
          <a href={`tel:${contact.phone}`} className="no-underline hover:no-underline">
            {contact.phone}
          </a>
        </li>
      )}
    </ul>
  );
}
