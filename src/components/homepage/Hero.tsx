"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { socials } from "@/lib/socials";

const roles = [
  "MERN Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Problem Solver",
  "WordPress Expert",
  "SEO Optimization",
];

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "20+", label: "Projects Completed" },
  { value: "10+", label: "Happy Clients" },
  { value: "20+", label: "Technologies" },
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for the roles
  useEffect(() => {
    const current = roles[roleIndex];

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && text === current) delay = 1600;
    else if (isDeleting && text === "") delay = 350;

    const timer = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(current.slice(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative -mt-16 overflow-hidden pt-16">
      {/* Background glows (the code backdrop sits behind everything) */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-primary/15 absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full blur-[140px]" />
        <div className="bg-accent-2/10 absolute top-1/3 -right-40 size-[420px] rounded-full blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-8 lg:pt-20 lg:pb-24">
        {/* Left — intro */}
        <div className="text-center lg:text-left">
          <div className="bg-card/70 inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium backdrop-blur sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance work
          </div>

          <p className="text-muted-foreground mt-6 font-mono text-sm sm:text-base">
            Hello World, I&apos;m
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Abed <span className="text-gradient">Hossain</span>
          </h1>

          {/* Typewriter */}
          <p className="mt-4 min-h-[1.75em] font-mono text-lg font-semibold sm:text-2xl">
            <span className="text-primary">&gt;</span> <span>{text}</span>
            <span
              className="bg-primary ml-0.5 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.18em] animate-pulse"
              aria-hidden="true"
            />
          </p>

          <p className="text-muted-foreground mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0">
            I build fast, accessible and user-friendly web applications from
            concept to deployment — turning ideas into polished products with
            clean code and thoughtful design.
          </p>

          <p className="text-muted-foreground mt-4 inline-flex items-center gap-1.5 text-sm">
            <MapPin className="text-primary size-4" />
            Dhaka, Bangladesh
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link href="#projects" className="btn-primary">
              View My Work
              <ArrowRight />
            </Link>
            <a href="/cv.pdf" download className="btn-secondary">
              <Download />
              Download CV
            </a>
          </div>

          {/* Socials */}
          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <span className="text-muted-foreground text-sm">Find me on</span>
            <span className="bg-border h-px w-6" aria-hidden="true" />
            <ul className="flex gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="icon-btn"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right — photo + code card */}
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative lg:pb-16 lg:pl-10">
            {/* Photo */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] sm:max-w-[360px] lg:mr-0 lg:ml-auto lg:max-w-[400px]">
              <div
                className="from-primary/70 to-accent-2/70 absolute -inset-px rounded-[1.75rem] bg-gradient-to-br"
                aria-hidden="true"
              />
              <div className="bg-card relative size-full overflow-hidden rounded-[1.7rem]">
                <Image
                  src="/abed-hossain.png"
                  alt="Portrait of Abed Hossain"
                  fill
                  priority
                  sizes="(max-width: 640px) 340px, 400px"
                  className="object-cover object-top"
                />
              </div>

              {/* Experience badge */}
              <div className="card-surface absolute -top-4 -right-3 px-4 py-3 shadow-xl sm:-right-6">
                <p className="text-gradient text-2xl font-extrabold">2+</p>
                <p className="text-muted-foreground text-xs">Years coding</p>
              </div>
            </div>

            {/* Code window */}
            <div className="card-surface relative mx-auto mt-5 hidden w-full max-w-[400px] overflow-hidden sm:block shadow-2xl shadow-black/10 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[320px] xl:w-[350px] dark:shadow-black/40">
              <div className="bg-muted/60 flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="text-muted-foreground ml-2 font-mono text-[11px]">
                  developer.ts
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed sm:text-[13px]">
                <code>
                  <span className="text-[#a855f7]">const</span>{" "}
                  <span className="text-accent-2">developer</span> = {"{"}
                  {"\n  "}name: <span className="text-primary">&quot;Abed Hossain&quot;</span>,
                  {"\n  "}role: <span className="text-primary">&quot;MERN Stack Dev&quot;</span>,
                  {"\n  "}stack: [<span className="text-primary">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-primary">&quot;Node&quot;</span>,{" "}
                  <span className="text-primary">&quot;MongoDB&quot;</span>],
                  {"\n  "}available: <span className="text-[#d97706] dark:text-[#fbbf24]">true</span>,
                  {"\n"}
                  {"};"}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <dl className="card-surface grid grid-cols-2 overflow-hidden sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={[
                "border-border px-4 py-6 text-center sm:py-8",
                i < 2 ? "border-b sm:border-b-0" : "",
                i % 2 === 0 ? "border-r" : "",
                i === 1 ? "sm:border-r" : "",
              ].join(" ")}
            >
              <dt className="text-gradient text-3xl font-extrabold sm:text-4xl">{stat.value}</dt>
              <dd className="text-muted-foreground mt-1 text-xs sm:text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
