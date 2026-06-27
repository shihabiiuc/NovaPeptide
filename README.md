# NovaPeptide Research - Astro.js Peptide & Biotechnology Website Template

A premium Astro.js website template designed for peptide manufacturers, biotechnology companies, pharmaceutical research organizations, laboratory equipment suppliers, and scientific research institutions.

Built with Astro, React, Tailwind CSS, and TypeScript, NovaPeptide Research delivers a modern, high-performance experience with a clean scientific design focused on innovation, precision, and trust.

![Astro](https://img.shields.io/badge/Astro-5.16.0-FF5D01?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.17-38B2AC?logo=tailwind-css&logoColor=white)

---

# 🖼️ Preview

### Website Preview

<img alt="NovaPeptide Research Website" src="./public/novapeptide-preview.png" />

---

# 💼 Need a Custom Peptide or Biotechnology Website?

Are you looking for a modern, fast, and professionally designed website for your peptide, biotechnology, pharmaceutical, laboratory, or life sciences business?

I specialize in building premium Astro.js websites that are responsive, SEO-friendly, and optimized for performance.

## 🎥 Watch My Introduction

[![Watch the Video](./public/video-thumbnail.png)](https://vimeo.com/1203242775)

## 👉 **[Contact me on Fiverr - Peptide Website Gig](https://www.fiverr.com/s/Zm882PR)**

# ✨ Features

- 🚀 Built with Astro 5
- ⚛️ Interactive React Components
- 🎨 Tailwind CSS 4
- 📱 Fully Responsive Layout
- ⚡ Lightning-Fast Performance
- ♿ Accessibility Friendly
- 🔍 SEO Optimized
- 🎭 Smooth Animations
- 🧬 Modern Biotechnology Design
- 📄 Scientific Documentation Pages
- 🧪 Laboratory & Research Focused UI
- 🎯 Clean Component Architecture
- 🌙 Professional Dark Theme

---

# 📦 Included Pages

- Home
- Peptide Synthesizers
- Research Peptides
- Documentation
- Laboratory Reagents
- Symposium
- About
- Contact

---

# 🚀 Quick Start

## Requirements

- Node.js 18+
- npm

## Installation

Clone the repository

```bash
git clone https://github.com/yourusername/novapeptide.git

cd novapeptide
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open

```
http://localhost:4321
```

---

# ⚙️ Configuration

Update the website configuration in:

```
src/config/site.ts
```

Example:

```ts
export const SITE = {
  title: "NovaPeptide Research",
  description:
    "Premium research peptides, peptide synthesizers, laboratory reagents and scientific solutions.",
  url: "https://yourdomain.com",
  author: "NovaPeptide Research",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "",
  facebook: "",
  x: "",
} as const;
```

---

# 📝 Contact Form

The Contact page currently contains a frontend-only form.

You can integrate it with services such as:

- Formspree
- Netlify Forms
- Basin
- Getform
- Your own API

Simply update the form submission handler inside the Contact form component.

---

# 🎨 Customization

## Branding

Replace

- Logo
- Favicon
- Company Name
- Contact Information

inside

```
src/config/
```

---

## Images

Replace placeholder images located in

```
src/assets/
```

with your own:

- Laboratory photos
- Scientists
- Research facilities
- Equipment
- Products

---

## Navigation

Edit

```
src/config/navigation.ts
```

Example

```ts
export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Peptide Synthesizers", href: "/peptide-synthesizers" },
  { name: "Peptides", href: "/peptides" },
  { name: "Reagents", href: "/reagents" },
  { name: "Documentation", href: "/documentation" },
  { name: "Symposium", href: "/symposium" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];
```

---

# 📁 Project Structure

```
/
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── home/
│   │   ├── react/
│   │   └── ui/
│   │
│   ├── config/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   └── utils/
│
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

# 🛠 Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| npm install     | Install dependencies     |
| npm run dev     | Start development server |
| npm run build   | Build production files   |
| npm run preview | Preview production build |
| npm run astro   | Run Astro CLI            |

---

# 🚀 Deployment

Build the project

```bash
npm run build
```

The production files will be generated inside

```
dist/
```

Deploy to any static hosting provider including

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages
- AWS S3
- DigitalOcean App Platform

---

# 🧬 Suitable For

NovaPeptide Research can be adapted for:

- Peptide Manufacturers
- Biotechnology Companies
- Pharmaceutical Research
- Laboratory Equipment Suppliers
- CROs
- Chemical Suppliers
- Medical Research Organizations
- Scientific Institutions
- Research Laboratories
- Life Sciences Companies

---

# 📄 Disclaimer

NovaPeptide Research is a fictional demonstration website created as a design and development template.

Any company names, testimonials, statistics, products, or scientific content included in the demo are provided solely for illustrative purposes and should be replaced before production use.

---

# 📜 License

Released under the MIT License.

---

Built with ❤️ using Astro, React & Tailwind CSS.
