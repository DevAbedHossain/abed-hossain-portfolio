"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionHeading from "@/components/shared/SectionHeading";

const tabs = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend" },
] as const;

type TabId = (typeof tabs)[number]["id"];

type Project = {
  title: string;
  description: string;
  tech: string[];
  category: Exclude<TabId, "all">;
  github: string;
  live: string;
  image: string;
  gradient: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "HireLoop",
    description:
      "Job portal that connects job seekers with companies. Search roles by title or location, browse trending positions and manage everything from a dashboard.",
    tech: ["Next.js", "Better Auth", "Express", "MongoDB", "Stripe"],
    category: "fullstack",
    github: "https://github.com/DevAbedHossain/hireloop_client",
    live: "https://hireloop-client-project.vercel.app/",
    image: "/projects/hireloop.png",
    gradient: "from-[#18181b] to-[#6366f1]",
    featured: true,
  },
  {
    title: "FixMate",
    description:
      "Device and home-appliance repair marketplace. Book verified technicians, track each step of the job and pay through Stripe only after the work is done.",
    tech: ["Next.js", "Better Auth", "Express", "MongoDB", "Stripe"],
    category: "fullstack",
    github: "https://github.com/DevAbedHossain/fixmate-client-project",
    live: "https://fixmate-client-project.vercel.app/",
    image: "/projects/fixmate.png",
    gradient: "from-[#2563eb] to-[#38bdf8]",
    featured: true,
  },
  {
    title: "StudioSpace",
    description:
      "Studio booking platform for recording studios, podcast booths and rehearsal rooms. Browse by category, compare hourly rates and reserve a space in minutes.",
    tech: ["Next.js", "Better Auth", "Express", "MongoDB", "Swiper"],
    category: "fullstack",
    github: "https://github.com/DevAbedHossain/studio-space-project",
    live: "https://studiospace-fontend.vercel.app/",
    image: "/projects/studiospace.png",
    gradient: "from-[#0f172a] to-[#6366f1]",
    featured: true,
  },
  {
    title: "HERO.IO",
    description:
      "App store showcase with trending apps, download and review stats, app detail pages and an installation list that keeps track of what you've added.",
    tech: ["Next.js", "Tailwind CSS", "React Toastify"],
    category: "frontend",
    github: "https://github.com/DevAbedHossain/nextjs-apps-project-practice",
    live: "https://nextjs-apps-project-practice-zeta.vercel.app/",
    image: "/projects/heroio.png",
    gradient: "from-[#8b5cf6] to-[#a855f7]",
  },
  {
    title: "FitLog",
    description:
      "Dark gym companion with a library of twelve lifts across every muscle group. Add a workout to today's plan, save favourites and watch the week add up.",
    tech: ["Next.js", "Tailwind CSS", "React Toastify"],
    category: "frontend",
    github: "https://github.com/DevAbedHossain/nextjs-a6-fitlog-project",
    live: "https://nextjs-a6-fitlog-project.vercel.app/",
    image: "/projects/fitlog.png",
    gradient: "from-[#0a0a0a] to-[#84cc16]",
  },
  {
    title: "Book Vibe",
    description:
      "Book discovery app to browse classics, read the details of each title, keep read and wishlist shelves, and chart pages read with Recharts.",
    tech: ["Next.js", "DaisyUI", "Recharts"],
    category: "frontend",
    github: "https://github.com/DevAbedHossain/nextjs-books-vibes-project-practice",
    live: "https://nextjs-books-vibes-project-practice.vercel.app/",
    image: "/projects/bookvibe.png",
    gradient: "from-[#16a34a] to-[#4ade80]",
  },
];

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const Projects = () => {
  const [activeTab, setActiveTab] = useState<TabId>("all");

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="projects"
          title={
            <>
              Featured <span className="text-gradient">Projects</span>
            </>
          }
          description="Real products I've designed, built and shipped — every one open-source on GitHub and live for you to try."
        />

        {/* Filters */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {tabs.map((tab) => {
            const count =
              tab.id === "all"
                ? projects.length
                : projects.filter((project) => project.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
                className="filter-pill"
              >
                {tab.label}
                <span className="font-mono text-[11px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={`${activeTab}-${project.title}`}
              className="group card-surface card-hover animate-in fade-in slide-in-from-bottom-3 flex flex-col overflow-hidden duration-500"
            >
              {/* Screenshot */}
              <div
                className={cn(
                  "relative aspect-[16/10] overflow-hidden border-b border-border bg-gradient-to-br",
                  project.gradient
                )}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} — homepage screenshot`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {project.featured && (
                  <span className="bg-primary text-primary-foreground absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-md">
                    Featured
                  </span>
                )}
                <span className="bg-background/85 text-foreground absolute top-3 right-3 rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] font-medium backdrop-blur">
                  {project.category === "fullstack" ? "Full-Stack" : "Frontend"}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="group-hover:text-primary text-lg font-bold transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <li key={tech} className="tech-chip">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex gap-2.5 border-t border-border pt-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary h-9 flex-1 px-3"
                  >
                    <ExternalLink />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} — source code on GitHub`}
                    className="btn-secondary h-9 px-3.5"
                  >
                    <GitHubIcon />
                    Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/DevAbedHossain?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GitHubIcon />
            View all repositories
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
