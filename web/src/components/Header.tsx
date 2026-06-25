"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const navItems = [
  { label: "Clinical Tool", href: "/lookup" },
  { label: "Terpenes", href: "/terpenes" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border-subtle">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href.startsWith("/#") && pathname === "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <nav className="flex items-center gap-4 md:hidden">
          <Link
            href="/lookup"
            className="text-sm text-text-secondary hover:text-text-primary"
          >
            Clinical
          </Link>
          <Link
            href="/terpenes"
            className="text-sm text-text-secondary hover:text-text-primary"
          >
            Terpenes
          </Link>
          <Link
            href="/pricing"
            className="text-sm text-text-secondary hover:text-text-primary"
          >
            Pricing
          </Link>
        </nav>
      </div>
    </header>
  );
}
