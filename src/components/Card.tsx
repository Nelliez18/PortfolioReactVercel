import type { HTMLAttributes } from "react"

export default function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`theme-card rounded-2xl border border-indigo-500/15 ${className}`}
      {...props}
    />
  )
}
