import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/shared/Logo";
import { socials, whatsapp } from "@/lib/socials";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Web Development",
  "MERN Stack Apps",
  "UI / UX Design",
  "SEO Optimization",
  "WordPress Development",
];

const contactInfo = [
  {
    icon: Mail,
    label: "devabedhossain@gmail.com",
    href: "mailto:devabedhossain@gmail.com",
  },
  {
    icon: Phone,
    label: "+880 1625-720824",
    href: "https://wa.me/8801625720824",
    external: true,
  },
  { icon: MapPin, label: "Dhaka, Bangladesh" },
];

const footerSocials = [...socials, whatsapp];

const copyrightYear = 2026;

const headingClass = "text-sm font-semibold";
const linkClass =
  "text-muted-foreground hover:text-primary text-sm transition-colors duration-200";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-8 lg:py-16">
          {/* Brand */}
          <div className="space-y-5">
            <Logo />
            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
              Full-stack web developer crafting fast, accessible and
              user-friendly web experiences from Dhaka to the world.
            </p>
            <ul className="flex flex-wrap gap-2">
              {footerSocials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="icon-btn size-9"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className={headingClass}>Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service} className="text-muted-foreground text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={headingClass}>Get in Touch</h3>
            <ul className="mt-4 space-y-3">
              {contactInfo.map(({ icon: Icon, label, href, external }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="bg-accent text-accent-foreground flex size-8 shrink-0 items-center justify-center rounded-lg">
                    <Icon className="size-4" />
                  </span>
                  {href ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={`${linkClass} min-w-0 truncate`}
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="text-muted-foreground text-sm">{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-border py-6 sm:flex-row">
          <p className="text-muted-foreground text-center text-xs sm:text-sm">
            © {copyrightYear} <span className="text-foreground font-semibold">Abed Hossain</span>.
            All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-muted-foreground font-mono text-xs">
              Built with <span className="text-foreground">Next.js</span> &amp;{" "}
              <span className="text-foreground">Tailwind CSS</span>
            </p>
            <Link href="#home" aria-label="Back to top" className="icon-btn size-9">
              <ArrowUp />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
