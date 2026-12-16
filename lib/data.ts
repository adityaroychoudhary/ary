export interface Project {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  href?: string;
}

export const projects: Project[] = [
  {
    slug: "synapse",
    title: "Synapse",
    description:
      "Minimalist publishing platform and personal knowledge garden.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "https://synapse-personalblog.vercel.app",
  },
  {
    slug: "airchat",
    title: "AirChat",
    description:
      "A fast and performant chat app with securing messaging and live reactions.",
    tech: ["React", "Tailwind CSS", "Socket.io", "Express JS", "Mongo DB"],
    href: "https://airchat-ctlh.onrender.com",
  },
  {
    slug: "monograph",
    title: "Monograph",
    description: "A local-first screen time tracker.",
    tech: ["Rust", "React", "Tauri", "Cross-platform"],
    href: "https://github.com/adityaroychoudhary/monograph",
  },
  {
    slug: "fluxdl",
    title: "FluxDL",
    description:
      "A self-hosted video downloader. Uses yt-dlp and FastAPI for the backend.",
    tech: ["React", "Fast API", "yt-dlp", "Python"],
    href: "https://github.com/adityaroychoudhary/fluxdl",
  },
  {
    slug: "weitgeist",
    title: "Weitgeist",
    description: "A modern and fast alternative to the Wikipedia website",
    tech: ["Next.js", "Typescript", "APIs", "shadcn/ui"],
    href: "https://weitgeist.vercel.app",
  },
];

export const links = {
  github: "https://github.com/adityaroychoudhary",
  lotgh: "https://grokipedia.com/page/Legend_of_the_Galactic_Heroes",
};

export const contact = {
  email: "ar006985@gmail.com",
  socials: {
    x: "https://x.com/adityaroych",
    mastodon: "https://mastodon.social/@adityaroychoudhary",
    github: "https://github.com/adityaroychoudhary",
    instagram: "https://instagram.com/ssigmaadi",
    // linkedin: "https://linkedin.com/in/aditya-roychoudhary-075930283/",
  },
};
