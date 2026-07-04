import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "gold" | "success" | "blue" | "red"
  className?: string
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
    gold: "bg-gold/20 text-gold border border-gold/30",
    success: "bg-success/20 text-success border border-success/30",
    blue: "bg-french-blue/20 text-french-blue border border-french-blue/30",
    red: "bg-french-red/20 text-french-red border border-french-red/30",
  }

  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}
