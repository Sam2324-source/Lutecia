import { cn } from "@/lib/utils"

interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
  light?: boolean
}

export function SectionTitle({ title, subtitle, className, light }: SectionTitleProps) {
  return (
    <div className={cn("text-center mb-12", className)}>
      <h2 className={cn(
        "text-3xl md:text-4xl font-bold mb-4",
        light ? "text-white" : "text-dark-navy dark:text-white"
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "text-lg max-w-2xl mx-auto",
          light ? "text-white/80" : "text-gray-600 dark:text-gray-400"
        )}>
          {subtitle}
        </p>
      )}
      <div className="mt-4 mx-auto w-24 h-1 rounded-full flag-gradient" />
    </div>
  )
}
