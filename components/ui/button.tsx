import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost";
}

const variants = {
  primary: "bg-[#151515] px-7 py-3 text-white shadow-[0_14px_38px_rgba(0,0,0,.14)] hover:bg-[#2a2a2a]",
  secondary: "border border-black/15 bg-white px-7 py-3 text-[#151515] hover:bg-[#fbf8f1]",
  ghost: "px-4 py-2 text-[#151515] hover:bg-black/5"
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild = false, children, ...props }, ref) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d3b877] disabled:pointer-events-none disabled:opacity-50",
      variants[variant],
      className
    );

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<{ className?: string }>, {
        className: cn(classes, (children.props as { className?: string }).className)
      });
    }

    return <button className={classes} ref={ref} {...props}>{children}</button>;
  }
);
Button.displayName = "Button";

export { Button };
