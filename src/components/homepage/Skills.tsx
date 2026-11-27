"use client";

import { useState } from "react";
import { Code2, Server, Palette, Globe, LayoutGrid } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const categories = [
  { id: "all", label: "All", icon: LayoutGrid },
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Server },
  { id: "design", label: "Design", icon: Palette },
  { id: "growth", label: "CMS & SEO", icon: Globe },
] as const;

type CategoryId = (typeof categories)[number]["id"];

const skills: {
  name: string;
  category: Exclude<CategoryId, "all">;
  level: number;
  color: string;
}[] = [
  // Frontend
  { name: "HTML5", category: "frontend", level: 95, color: "#e34f26" },
  { name: "CSS3", category: "frontend", level: 92, color: "#1572b6" },
  { name: "JavaScript", category: "frontend", level: 90, color: "#f7df1e" },
  { name: "TypeScript", category: "frontend", level: 85, color: "#3178c6" },
  { name: "React.js", category: "frontend", level: 92, color: "#61dafb" },
  { name: "Next.js", category: "frontend", level: 88, color: "#8b8b8b" },
  { name: "Tailwind CSS", category: "frontend", level: 94, color: "#38bdf8" },
  { name: "Bootstrap", category: "frontend", level: 88, color: "#7952b3" },

  // Backend
  { name: "Node.js", category: "backend", level: 87, color: "#5fa04e" },
  { name: "Express.js", category: "backend", level: 84, color: "#8b8b8b" },
  { name: "MongoDB", category: "backend", level: 85, color: "#47a248" },
  { name: "PostgreSQL", category: "backend", level: 78, color: "#4169e1" },
  { name: "REST APIs", category: "backend", level: 90, color: "#ff6c37" },
  { name: "Firebase", category: "backend", level: 76, color: "#ffca28" },

  // Design
  { name: "Figma", category: "design", level: 90, color: "#f24e1e" },
  { name: "Canva", category: "design", level: 93, color: "#00c4cc" },
  { name: "UI / UX Design", category: "design", level: 82, color: "#a855f7" },
  {
    name: "Responsive Design",
    category: "design",
    level: 95,
    color: "#6366f1",
  },

  // CMS & SEO
  { name: "WordPress", category: "growth", level: 88, color: "#47a8dc" },
  { name: "Elementor", category: "growth", level: 85, color: "#92000f" },
  { name: "SEO", category: "growth", level: 87, color: "#ff494a" },
  {
    name: "Technical SEO",
    category: "growth",
    level: 80,
    color: "#f59e0b",
  },
];

const categoryLabel = (category: string) =>
  category === "growth" ? "CMS / SEO" : category;

const getInitials = (name: string) => {
  if (name.startsWith("UI")) return "UX";
  if (name.includes(" ")) return name.split(" ")[0].slice(0, 2).toUpperCase();
  return name.slice(0, 2).toUpperCase();
};

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryId>("all");

  const filteredSkills =
    activeFilter === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="bg-muted/40 border-y border-border py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="skills"
          title={
            <>
              Skills &amp; <span className="text-gradient">Technologies</span>
            </>
          }
          description="The tools I use every day to design, build and ship reliable web products."
        />

        {/* Filters */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter skills"
        >
          {categories.map(({ id, label, icon: Icon }) => {
            const count =
              id === "all"
                ? skills.length
                : skills.filter((skill) => skill.category === id).length;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveFilter(id)}
                aria-pressed={activeFilter === id}
                className="filter-pill"
              >
                <Icon />
                {label}
                <span className="font-mono text-[11px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Skill cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredSkills.map((skill) => (
            <article
              key={`${activeFilter}-${skill.name}`}
              className="group card-surface card-hover animate-in fade-in zoom-in-95 p-5 duration-300"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold transition-transform duration-300 group-hover:scale-110"
                  style={{ color: skill.color, backgroundColor: `${skill.color}1f` }}
                  aria-hidden="true"
                >
                  {getInitials(skill.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{skill.name}</h3>
                  <p className="text-muted-foreground text-xs capitalize">
                    {categoryLabel(skill.category)}
                  </p>
                </div>
                <span className="text-primary font-mono text-sm font-semibold tabular-nums">
                  {skill.level}%
                </span>
              </div>

              <div
                className="bg-muted mt-4 h-1.5 overflow-hidden rounded-full"
                role="meter"
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div
                  className="from-primary to-accent-2 h-full rounded-full bg-gradient-to-r"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
