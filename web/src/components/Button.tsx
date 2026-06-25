import Link from "next/link";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-background hover:bg-accent/90 border border-accent",
  secondary:
    "bg-transparent text-text-primary border border-border-emphasis hover:border-accent hover:text-accent",
};

const baseClasses =
  "inline-flex items-center justify-center px-6 py-3 text-sm font-medium transition-colors rounded-sm";

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

interface ButtonElementProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: never;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type ButtonProps = ButtonLinkProps | ButtonElementProps;

export function Button(props: ButtonProps) {
  const { variant = "primary", children, className = "" } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, ...buttonProps } = props;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
