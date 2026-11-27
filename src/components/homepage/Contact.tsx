"use client";

import { useState } from "react";
import { MapPin, Mail, Send, Clock3 } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const WHATSAPP_NUMBER = "8801625720824"; // wa.me format (no +)
const EMAIL = "devabedhossain@gmail.com";

const contactCards = [
  {
    label: "WhatsApp",
    value: "+880 1625-720824",
    hint: "Fastest way to reach me",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: "whatsapp" as const,
    color: "#25d366",
    external: true,
  },
  {
    label: "Email",
    value: EMAIL,
    hint: "For detailed project briefs",
    href: `mailto:${EMAIL}`,
    icon: Mail,
    color: "#059669",
    external: false,
  },
  {
    label: "Location",
    value: "Dhaka, Bangladesh (GMT+6)",
    hint: "Working worldwide, remotely",
    href: "https://maps.google.com/?q=Dhaka,Bangladesh",
    icon: MapPin,
    color: "#0891b2",
    external: true,
  },
];

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.347-.347.52-.52.174-.173.232-.298.347-.497.115-.198.059-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 3.354c-.01-.001-.02-.001-.03 0m.03 0c.003 0 .004 0 .004 0z" />
    <path d="M11.999 21.999a9.9 9.9 0 0 1-5-1.35l-.36-.213-3.75.75.75-3.66-.235-.375a9.86 9.86 0 0 1-1.51-5.26c-.002-5.45 4.435-9.884 9.888-9.884a9.82 9.82 0 0 1 6.984 2.896 9.767 9.767 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.883 9.884m8.412-18.297A11.874 11.874 0 0 0 11.999.359c-6.558 0-11.904 5.34-11.9 11.897a11.9 11.9 0 0 0 1.596 5.96L.102 24l5.684-1.49a11.9 11.9 0 0 0 5.68 1.444h.005c6.554 0 11.896-5.34 11.9-11.897a11.8 11.8 0 0 0-3.494-8.42" />
  </svg>
);

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // No backend yet — compose the message in the visitor's email client
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const mailtoSubject = subject || `Portfolio inquiry from ${name}`;
    const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;
  };

  const fieldClass =
    "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15";

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-primary/10 absolute -bottom-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="contact"
          title={
            <>
              Let&apos;s Build Something <span className="text-gradient">Great Together</span>
            </>
          }
          description="Have a project in mind, a question, or just want to say hi? My inbox is always open — I usually reply within 24 hours."
        />

        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Info */}
          <div className="flex flex-col gap-4">
            {contactCards.map(({ label, value, hint, href, icon, color, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group card-surface card-hover flex items-center gap-4 p-4 sm:p-5"
              >
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: color }}
                >
                  {icon === "whatsapp" ? (
                    <WhatsAppIcon className="size-6" />
                  ) : (
                    (() => {
                      const Icon = icon;
                      return <Icon className="size-6" />;
                    })()
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-muted-foreground text-xs">{label}</p>
                  <p className="truncate font-semibold">{value}</p>
                  <p className="text-muted-foreground text-xs">{hint}</p>
                </div>
              </a>
            ))}

            <div className="card-surface border-primary/30 bg-accent/60 flex items-center gap-3 p-4 sm:p-5">
              <Clock3 className="text-primary size-5 shrink-0" />
              <p className="text-sm">
                <span className="font-semibold">Typical response time:</span>{" "}
                <span className="text-muted-foreground">under 24 hours</span>
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="card-surface p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-primary">$</span>
              <span className="text-muted-foreground">send-message --to abed</span>
            </div>
            <h3 className="mt-2 text-xl font-bold">Send me a message</h3>
            <p className="text-muted-foreground mt-1 text-sm">
              Fill in the form and your email app will open with the message
              ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">
                    Your Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    autoComplete="name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Your Email <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    autoComplete="email"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project…"
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto sm:px-8">
                <Send />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
