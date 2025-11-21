import * as React from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "retro";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    
    const variants = {
      default: "bg-primary text-primary-foreground border-2 border-border shadow-retro hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none active:translate-y-[4px] active:translate-x-[4px] transition-all",
      destructive: "bg-destructive text-destructive-foreground border-2 border-border shadow-retro hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none active:translate-y-[4px] active:translate-x-[4px] transition-all",
      outline: "border-2 border-border bg-background hover:bg-accent hover:text-accent-foreground",
      secondary: "bg-secondary text-secondary-foreground border-2 border-border shadow-retro hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none active:translate-y-[4px] active:translate-x-[4px] transition-all",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      link: "text-primary underline-offset-4 hover:underline",
      retro: "bg-accent text-accent-foreground border-2 border-border shadow-retro font-mono uppercase tracking-wider hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none active:translate-y-[4px] active:translate-x-[4px] transition-all"
    }

    const sizes = {
      default: "h-10 px-5 py-2",
      sm: "h-9 rounded-md px-3 text-xs",
      lg: "h-12 rounded-lg px-8 text-base",
      icon: "h-10 w-10",
    }

    const Comp = "button" 
    
    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
