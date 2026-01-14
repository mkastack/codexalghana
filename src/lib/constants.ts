// Codexal Ghana - Company Constants

export const COMPANY = {
  name: "Codexal Ghana",
  fullName: "Codexal Ghana Technology",
  tagline: "The Dux of Positive Technology",
  email: "codexalghana@gmail.com",
  adminEmail: "codexalghana@gmail.com",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/104447962",
  github: "https://github.com/codexalghana",
  twitter: "https://x.com/codexalg",
  email: `mailto:${COMPANY.email}`,
} as const;

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
] as const;
