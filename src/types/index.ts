export type Media = { src: string; alt: string };

export type Entry = {
  id: string;
  title: string;
  summary: string;
  category: string;
  image?: Media;
};

export type Project = Entry & {
  location: string;
  status: "En cours" | "Terminé" | "À venir";
  presentation: string;
  context: string;
  activities: string[];
  gallery?: Media[];
  impact?: string;
};

export type Article = Entry & {
  date: string;
  body: string[];
  gallery?: Media[];
};

export type Partner = { name: string; logo: string; url?: string };

export type Contact = {
  logo?: string;
  email?: string;
  phone?: string;
  address?: string;
  newsletterUrl?: string;
  socials: { label: string; url: string }[];
};

export type AreaId = string;

export interface Area {
  id: string;
  title: string;
  image: string;
  description: string;
  objectives: string[];
  activities: string[];
}
