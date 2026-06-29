// Site configuration
export const SITE = {
  title: "NovaPeptide Research",
  description:
    "NovaPeptide Research provides high-quality research peptides, analytical documentation, and laboratory-focused solutions designed to support scientific research and innovation.",
  url: "https://novapep.netlify.app",
  author: "NovaPeptide",
} as const;

export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Peptide Synthesizers", href: "/peptide-synthesizers" },
  { name: "Peptides", href: "/peptides" },
  { name: "Documentation", href: "/documentation" },
  { name: "Reagents", href: "/reagents" },
  { name: "Symposium", href: "/symposium" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/aapptec/",
  twitter: "https://x.com/aapptec",
  facebook: "https://www.facebook.com/aapptecpeptides",
} as const;
