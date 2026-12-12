import Link from "next/link";
import { ArrowRight, MoveDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "bronze" | "light";
type Size = "md" | "lg" | "sm";

const base =
  "group/btn inline-flex items-center justify-center gap-3 rounded-2xl font-semibold uppercase tracking-[0.18em] text-[12px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-charcoal text-ivory hover:bg-bronze hover:text-offwhite hover:-translate-y-px",
  bronze:
    "bg-bronze-deep text-offwhite hover:bg-charcoal hover:-translate-y-px",
  outline:
    "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory hover:-translate-y-px",
  light:
    "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal hover:-translate-y-px",
  ghost:
    "text-charcoal hover:text-bronze",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4",
  md: "h-11 px-6",
  lg: "h-14 px-8 text-[13px]",
};

interface StoneButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
}

export function StoneButton({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  ...props
}: StoneButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
          aria-hidden
        />
      )}
    </button>
  );
}

interface StoneLinkProps extends React.ComponentProps<typeof Link> {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
}

export function StoneLink({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  href,
  ...props
}: StoneLinkProps) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      <span>{children}</span>
      {withArrow && (
        <MoveDown className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1 "
          aria-hidden />
      )}
      
    </Link>
  );
}
