import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../utils";
import "./ui.css";

const buttonVariants = cva("ui-btn", {
  variants: {
    variant: {
      default: "ui-btn--default",
      outline: "ui-btn--outline",
      destructive: "ui-btn--destructive",
      ghost: "ui-btn--ghost",
    },
    size: {
      sm: "ui-btn--sm",
      md: "ui-btn--md",
      lg: "ui-btn--lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
