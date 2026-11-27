import Link from "next/link";
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Abed Hossain — Home"
    >
      <span
        className="bg-primary text-primary-foreground flex h-9 min-w-9 shrink-0 items-center justify-center rounded-lg px-2 font-mono text-[13px] font-bold shadow-md shadow-primary/25 transition-transform duration-300 group-hover:-rotate-3"
        aria-hidden="true"
      >
        {"<AH/>"}
      </span>
      <span className="text-lg font-bold tracking-tight">
        Abed Hossain<span className="text-primary">.</span>dev
      </span>
    </Link>
  );
};

export default Logo;
