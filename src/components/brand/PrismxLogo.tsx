import Link from "next/link";
import { cn } from "@/lib/utils";

export function PrismxLogo({
  className,
  asLink = true,
  size = "sm",
}: {
  className?: string;
  asLink?: boolean;
  size?: "sm" | "lg";
}) {
  const imgSize = size === "lg" ? "h-12 w-12" : "h-9 w-9";
  const textSize = size === "lg" ? "text-2xl" : "text-lg";

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <img
        src="/prismx-logo.jpg"
        alt="PRISMX Logo"
        className={cn(
          "rounded-full border border-neon/50 object-cover shadow-[0_0_16px_rgba(0,255,106,0.35)]",
          imgSize
        )}
      />
      <span className={cn("font-display font-extrabold tracking-[0.18em] text-white", textSize)}>
        PR<span className="text-neon">i</span>SM
        <span className="text-neon">X</span>
      </span>
    </span>
  );

  if (!asLink) return content;
  return (
    <Link
      href="/"
      aria-label="PRISMX — AIOS by Prism Home"
      className="rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-neon"
    >
      {content}
    </Link>
  );
}
