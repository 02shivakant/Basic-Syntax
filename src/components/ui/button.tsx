import { cva, type VariantProps } from "class-variance-authority";
import { cloneElement, isValidElement, type ComponentProps, type ReactElement } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-sm font-semibold outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/85",
        gradient:
          "bg-[image:var(--gradient)] text-[#06080c] shadow-[0_8px_30px_-8px_rgba(103,232,249,0.55)] before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-[20deg] before:bg-white/50 before:blur-[2px] before:transition-transform before:duration-700 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-6px_rgba(134,247,195,0.6)] hover:before:translate-x-[420%]",
        outline:
          "border border-white/15 bg-white/[0.04] text-foreground backdrop-blur hover:border-brand-cyan/60 hover:bg-white/[0.08]",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "text-foreground/80 hover:bg-white/10 hover:text-foreground",
        destructive: "bg-destructive text-[#06080c] hover:bg-destructive/85",
        link: "rounded-none text-brand-cyan underline-offset-4 hover:underline",
      },
      size: {
          default: "h-10 px-5",
          xs: "h-7 px-3 text-xs",
          sm: "h-9 px-4 text-[13px]",
          lg: "h-12 px-7 text-base",
          icon: "size-10",
          "icon-xs": "size-7",
          "icon-sm": "size-8",
          "icon-lg": "size-12",
        },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the single child element (e.g. <Link>) with button styles. */
    asChild?: boolean;
  };

export function Button({ className, variant, size, asChild = false, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (asChild && isValidElement<{ className?: string }>(children)) {
    const child = children as ReactElement<{ className?: string }>;
    return cloneElement(child, {
      ...props,
      className: cn(classes, child.props.className),
    } as { className?: string });
  }

  return (
    <button data-slot="button" className={classes} {...props}>
      {children}
    </button>
  );
}