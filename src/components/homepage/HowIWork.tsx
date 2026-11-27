import { MessageSquare, PenTool, Code2, Rocket } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Every project starts with a conversation. We explore your goals, target users and requirements until the scope is crystal clear.",
    icon: MessageSquare,
    tag: "Deep-dive call",
  },
  {
    step: "02",
    title: "Design",
    description:
      "I translate requirements into wireframes and clean, accessible UI — designed mobile-first and aligned with your brand identity.",
    icon: PenTool,
    tag: "UI / UX",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Your product comes to life with modern, scalable, well-tested code. You get regular previews and can track progress at every stage.",
    icon: Code2,
    tag: "Clean code",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "Smooth deployment with zero downtime — followed by ongoing maintenance, monitoring and improvements as your product grows.",
    icon: Rocket,
    tag: "Long-term care",
  },
];

const HowIWork = () => {
  return (
    <section id="process" className="bg-muted/40 border-y border-border py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="my process"
          title={
            <>
              How I <span className="text-gradient">Work</span>
            </>
          }
          description="A simple, transparent workflow — so you always know what's happening and what comes next, from the first call to long after launch."
        />

        <div className="relative mt-14 lg:mt-16">
          {/* Connecting line (desktop) */}
          <div
            className="via-primary/40 absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-transparent to-transparent xl:block"
            aria-hidden="true"
          />

          <ol className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map(({ step, title, description, icon: Icon, tag }) => (
              <li key={step} className="group relative flex flex-col">
                <div className="mb-5 flex items-center gap-3 xl:justify-center">
                  <span className="bg-background border-primary/40 text-primary group-hover:bg-primary group-hover:text-primary-foreground relative z-10 flex size-14 items-center justify-center rounded-2xl border-2 transition-colors duration-300">
                    <Icon className="size-6" />
                  </span>
                  <span className="text-muted-foreground font-mono text-sm xl:hidden">
                    Step {step}
                  </span>
                </div>

                <article className="card-surface card-hover flex-1 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-primary font-mono text-xs font-semibold">
                      {step}.
                    </span>
                    <span className="bg-accent text-accent-foreground rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold">{title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {description}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
