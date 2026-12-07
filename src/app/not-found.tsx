import Link from "next/link";
import { DynamicIsland } from "@/components/DynamicIsland";
import { MagneticButton } from "@/components/fx/MagneticButton";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="animate-glitch font-display text-7xl font-medium tracking-widest text-white drop-shadow-[0_0_24px_rgba(0,255,106,0.45)] sm:text-9xl">
        4<span className="accent-serif">0</span>4
      </p>

      <svg viewBox="0 0 320 40" className="my-6 w-64" fill="none" aria-hidden="true">
        <path d="M0 20 H110 L125 8" stroke="#00FF6A" strokeWidth="2" />
        <path d="M195 32 L210 20 H320" stroke="#00FF6A" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="125" cy="8" r="3.5" fill="#00FF6A" />
        <circle cx="195" cy="32" r="3.5" fill="#5C6B61" />
      </svg>

      <div className="mb-8 w-full max-w-md">
        <DynamicIsland
          state="error"
          title="Couldn't verify this page"
          subtitle="Route oracle returned 404 — target does not exist"
        />
      </div>

      <Link href="/">
        <MagneticButton size="lg">Back to home</MagneticButton>
      </Link>
    </div>
  );
}
