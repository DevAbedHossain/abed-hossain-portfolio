import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  color: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    role: "Founder, BloomCart",
    quote:
      "Abed turned our rough idea into a store our customers love. The checkout flow he built lifted our conversion rate by 40% in the first month.",
    rating: 5,
    color: "#10b981",
  },
  {
    name: "Daniel Okonkwo",
    role: "Product Manager, FinEdge",
    quote:
      "Rare combination of design sense and solid backend skills. He shipped our dashboard API ahead of schedule and stayed to polish the details.",
    rating: 5,
    color: "#0891b2",
  },
  {
    name: "Marta Nowak",
    role: "Owner, Studio Rosa",
    quote:
      "Exactly what my studio needed — a fast, elegant site that I can update myself. Abed even taught me how to use it beforehand.",
    rating: 4,
    color: "#8b5cf6",
  },
  {
    name: "James Carter",
    role: "CTO, LoopMetrics",
    quote:
      "Our Next.js app was a mess of legacy code. Abed refactored it without a single hour of downtime and cut the load time in half.",
    rating: 5,
    color: "#2563eb",
  },
  {
    name: "Priya Sharma",
    role: "Marketing Lead, ZenithCare",
    quote:
      "He rebuilt our site with SEO baked in from day one. Organic traffic doubled within three months — the numbers speak for themselves.",
    rating: 5,
    color: "#e11d48",
  },
  {
    name: "Andrei Popescu",
    role: "CEO, TravelNest",
    quote:
      "Communication on point from kickoff to launch. Mocks, revisions, delivery — everything happened exactly when he said it would.",
    rating: 4,
    color: "#d97706",
  },
];

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <figure className="card-surface hover:border-primary/40 relative w-[300px] shrink-0 p-6 transition-colors duration-300 sm:w-[380px]">
    <Quote className="text-primary/15 absolute top-5 right-5 size-9 fill-current" aria-hidden="true" />

    <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < testimonial.rating
              ? "size-4 fill-amber-400 text-amber-400"
              : "text-muted-foreground/30 size-4 fill-current"
          }
          aria-hidden="true"
        />
      ))}
    </div>

    <blockquote className="mt-4 text-sm leading-relaxed sm:text-[15px]">
      &ldquo;{testimonial.quote}&rdquo;
    </blockquote>

    <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
        style={{ backgroundColor: testimonial.color }}
        aria-hidden="true"
      >
        {testimonial.name
          .split(" ")
          .map((part) => part[0])
          .join("")}
      </span>
      <div>
        <p className="text-sm font-semibold">{testimonial.name}</p>
        <p className="text-muted-foreground text-xs">{testimonial.role}</p>
      </div>
    </figcaption>
  </figure>
);

const Testimonials = () => {
  const rowA = testimonials.slice(0, 3);
  const rowB = testimonials.slice(3);

  return (
    <section id="testimonials" className="overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="testimonials"
          title={
            <>
              What Clients <span className="text-gradient">Say</span>
            </>
          }
          description="Honest feedback from founders, CTOs and teams I've worked with around the world."
        />
      </div>

      {/* Two marquee rows — pause on hover, static with reduced motion */}
      <div
        className="mt-12 space-y-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] lg:mt-16"
        aria-label="Client testimonials"
      >
        <div className="flex">
          <div className="animate-marquee-left flex gap-5 pr-5 hover:[animation-play-state:paused]">
            {[...rowA, ...rowA].map((testimonial, i) => (
              <TestimonialCard key={`${testimonial.name}-${i}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
        <div className="flex">
          <div className="animate-marquee-right flex gap-5 pr-5 hover:[animation-play-state:paused]">
            {[...rowB, ...rowB].map((testimonial, i) => (
              <TestimonialCard key={`${testimonial.name}-${i}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
