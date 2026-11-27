import Image from "next/image";
import { ArrowRight, Calendar, Clock3 } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const posts = [
  {
    slug: "why-nextjs-in-2026",
    title: "Why Next.js is the Right Choice for Your Next Project",
    excerpt:
      "Server components, streaming and effortless APIs — here's how Next.js keeps shipping features while your codebase stays simple and fast.",
    category: "Next.js",
    date: "Nov 2, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80&auto=format&fit=crop",
    categoryColor: "#6366f1",
  },
  {
    slug: "mongodb-aggregation-pipelines",
    title: "5 MongoDB Aggregation Queries Every Developer Should Know",
    excerpt:
      "From $lookup to $bucket — practical aggregation patterns I use in production dashboards to turn raw data into real insights.",
    category: "Backend",
    date: "Oct 21, 2026",
    readTime: "9 min read",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop",
    categoryColor: "#10b981",
  },
  {
    slug: "seo-for-developers",
    title: "SEO for Developers: Rank Higher Without Extra Content",
    excerpt:
      "Technical SEO wins you can ship today — Core Web Vitals, structured data and clean semantics that make Google love your site.",
    category: "SEO",
    date: "Oct 9, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=80&auto=format&fit=crop",
    categoryColor: "#f43f5e",
  },
];

const Blog = () => {
  return (
    <section id="blog" className="bg-muted/40 border-y border-border py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="blog"
          title={
            <>
              Latest <span className="text-gradient">Articles</span>
            </>
          }
          description="Thoughts, tutorials and lessons learned while building for the web — practical over theoretical."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group card-surface card-hover relative flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span
                  className="absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-md"
                  style={{ backgroundColor: post.categoryColor }}
                >
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="text-muted-foreground flex items-center gap-4 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="size-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="group-hover:text-primary mt-3 text-lg leading-snug font-bold transition-colors duration-300">
                  <a href="#" className="after:absolute after:inset-0">
                    {post.title}
                  </a>
                </h3>
                <p className="text-muted-foreground mt-2 line-clamp-3 flex-1 text-sm leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/abed-hossain.png"
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 rounded-full object-cover object-top"
                    />
                    <span className="text-sm font-medium">Abed Hossain</span>
                  </div>
                  <span className="text-primary inline-flex items-center gap-1 text-sm font-semibold">
                    Read
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="btn-secondary">
            View all articles
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;
