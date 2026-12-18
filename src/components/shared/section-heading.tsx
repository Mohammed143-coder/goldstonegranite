import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

interface SectionHeadingProps {
  // eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  // eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-5xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "eyebrow flex items-center gap-3",
          align === "center" && "justify-center",
          dark && "text-sand"
        )}
      >
        <span
          aria-hidden
          className={cn(
            "inline-block h-px w-8 bg-bronze",
            align === "center" && "hidden"
          )}
        />
        {/* {eyebrow} */}
      </p>
      <h2
        className={cn(
          "display-2 mt-4 text-4xl sm:text-5xl lg:text-6xl",
          dark ? "text-ivory" : "text-charcoal/70"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-5xl text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            dark ? "text-ivory/70" : "text-stonegray"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
