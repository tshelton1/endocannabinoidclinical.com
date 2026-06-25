import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="mb-6 max-w-3xl text-xs leading-relaxed text-text-tertiary">
          This is a clinical reference tool, not a substitute for clinical
          judgment or institutional protocol. Always follow your
          institution&apos;s guidelines and consult with your anesthesia team
          when managing perioperative care.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-secondary">
          <Link href="/privacy-policy" className="hover:text-accent">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="hover:text-accent">
            Terms of Service
          </Link>
          <span className="text-text-tertiary">
            &copy; {new Date().getFullYear()} Endocannabinoid Clinical
          </span>
        </div>
      </div>
    </footer>
  );
}
