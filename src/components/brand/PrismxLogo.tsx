import Link from "next/link";
import Image from "next/image";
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
  const px = size === "lg" ? 48 : 36;
  const imgSize = size === "lg" ? "h-12 w-12" : "h-9 w-9";
  const textSize = size === "lg" ? "text-2xl" : "text-lg";

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <Image
        src="/prismx-logo.jpg"
        alt="PRISMX Logo"
        width={px}
        height={px}
        unoptimized
        priority
        className={cn(
          "shrink-0 rounded-full border border-neon/50 object-cover shadow-[0_0_16px_rgba(0,255,106,0.35)]",
          imgSize
        )}
      />
      <span className={cn("font-display font-bold tracking-[0.18em] text-white", textSize)}>
        PRISM<span className="text-neon">X</span>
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
