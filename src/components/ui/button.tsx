import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-[13.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50 hover:-translate-y-[1px] cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-[#f4f4f6] text-[#070709] hover:bg-white",
        accent: "bg-indigo-500 text-white hover:bg-indigo-400",
        outline:
          "border border-white/20 bg-white/[0.03] text-[#f4f4f6] hover:border-white/45 hover:bg-white/[0.08]",
        dark: "bg-[#0b0b0e] text-white hover:bg-[#1a1a22]",
        ghost: "text-[#9898a6] hover:text-white hover:bg-white/[0.05]",
      },
      size: {
        default: "px-5 py-[11px]",
        sm: "px-4 py-2 text-[12.5px]",
        icon: "h-[46px] w-[46px] rounded-[12px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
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
