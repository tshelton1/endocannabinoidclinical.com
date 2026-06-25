import Link from "next/link";
import { type ReactNode } from "react";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalLayout({ title, lastUpdated, sections }: LegalLayoutProps) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <p className="label-small mb-4">Legal</p>
      <h1 className="mb-2 text-2xl text-text-primary md:text-3xl">{title}</h1>
      <p className="mb-10 text-sm text-text-tertiary">
        Last updated: {lastUpdated}
      </p>

      <div className="grid gap-10 md:grid-cols-[240px_1fr]">
        <nav className="card h-fit p-6">
          <p className="label-small mb-4">Table of Contents</p>
          <ol className="space-y-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <Link
                  href={`#${section.id}`}
                  className="text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  {index + 1}. {section.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-12">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-8">
              <h2 className="mb-4 text-xl text-text-primary">
                {index + 1}. {section.title}
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-text-secondary">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
