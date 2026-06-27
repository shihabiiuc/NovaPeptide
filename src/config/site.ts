// Site configuration
export const SITE = {
  title: "NovaPeptide Research",
  description:
    "NovaPeptide Research provides high-quality research peptides, analytical documentation, and laboratory-focused solutions designed to support scientific research and innovation.",
  url: "https://yourdomain.com",
  author: "NovaPeptide",
} as const;

// export const NAVIGATION = [
//   { name: "Home", href: "/" },
//   { name: "Capabilities", href: "/capabilities" },
//   { name: "Use Cases", href: "/use-cases" },
//   { name: "Facilities", href: "/facilities" },
//   { name: "Request Quote", href: "/rfq" },
//   { name: "Documentation", href: "/documentation" },
// ] as const;
export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Peptide Synthesizers", href: "#" },
  { name: "Peptides", href: "#" },
  { name: "Documentation", href: "/documentation" },
  { name: "Reagents", href: "#" },
  { name: "Symposium", href: "#" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/aapptec/",
  twitter: "https://x.com/aapptec",
  facebook: "https://www.facebook.com/aapptecpeptides",
} as const;
