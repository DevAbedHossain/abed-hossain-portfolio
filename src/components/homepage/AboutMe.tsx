import Image from "next/image";
import Link from "next/link";
import { Briefcase, CircleCheck, Download, Mail, MapPin, Send } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const highlights = [
  "Responsive, mobile-first layouts that work on every screen",
  "Clean, maintainable code with reusable components",
  "Performance-focused: fast load times and SEO-friendly pages",
  "Clear communication and on-time delivery, every project",
];

const infoItems = [
  { icon: MapPin, label: "Location", value: "Dhaka, Bangladesh" },
  { icon: Briefcase, label: "Experience", value: "2+ Years" },
  { icon: Mail, label: "Email", value: "devabedhossain@gmail.com" },
  { icon: CircleCheck, label: "Freelance", value: "Available Now" },
];

const AboutMe = () => {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="about me"
          title={
            <>
              Turning ideas into <span className="text-gradient">real products</span>
            </>
          }
          description="A quick look at who I am, how I work and what I bring to a project."
        />

        <div className="mt-14 grid items-center gap-12 lg:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Image */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              className="border-primary/40 absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border-2 border-dashed"
              aria-hidden="true"
            />
            <div className="card-surface relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/abed-hossain.png"
                alt="Abed Hossain"
                fill
                sizes="(max-width: 1024px) 384px, 448px"
                className="object-cover object-top"
              />
            </div>

            <div className="card-surface absolute -bottom-6 -left-3 flex items-center gap-3 px-4 py-3 shadow-xl sm:-left-8">
              <span className="bg-accent text-accent-foreground flex size-11 items-center justify-center rounded-xl">
                <Briefcase className="size-5" />
              </span>
              <div>
                <p className="text-xl font-extrabold">20+ Projects</p>
                <p className="text-muted-foreground text-xs">Delivered worldwide</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Hi, I&apos;m Abed — a full-stack web developer from Dhaka.
            </h3>
            <p className="text-muted-foreground mt-5 leading-relaxed">
              Over the last two years I&apos;ve been building fast, accessible
              and user-friendly applications — from polished marketing sites to
              complete MERN-stack platforms with authentication, dashboards and
              APIs. I care about clean code, smooth user experience and
              shipping on time.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <CircleCheck className="text-primary mt-0.5 size-4 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {infoItems.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="card-surface flex items-center gap-3 rounded-xl p-3 transition-colors duration-300 hover:border-primary/40"
                >
                  <span className="bg-accent text-accent-foreground flex size-10 shrink-0 items-center justify-center rounded-lg">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-muted-foreground text-xs">{label}</dt>
                    <dd className="truncate text-sm font-semibold">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#contact" className="btn-primary">
                <Send />
                Let&apos;s Talk
              </Link>
              <a href="/cv.pdf" download className="btn-secondary">
                <Download />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
