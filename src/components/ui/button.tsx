import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_18px_45px_rgba(249,115,22,0.28)] hover:-translate-y-0.5 hover:from-orange-600 hover:to-amber-500",
        secondary:
          "border border-zinc-200 bg-white/80 text-zinc-950 shadow-premium-sm backdrop-blur hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white",
        ghost: "text-zinc-700 hover:bg-orange-50 hover:text-orange-700",
        tint: "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_18px_45px_rgba(249,115,22,0.28)] hover:-translate-y-0.5 hover:from-orange-600 hover:to-amber-500"
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-base"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
