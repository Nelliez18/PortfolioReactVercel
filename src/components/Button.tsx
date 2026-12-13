import type { ButtonHTMLAttributes } from "react"

type ButtonVariant = "primary" | "secondary" | "ghost"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-[0_4px_24px_rgba(99,102,241,0.3)] hover:-translate-y-px hover:shadow-[0_4px_32px_rgba(99,102,241,0.5)]",
  secondary:
    "border border-indigo-500/35 bg-transparent text-indigo-300 hover:-translate-y-px hover:border-indigo-400/70 hover:bg-indigo-500/10",
  ghost: "bg-transparent text-slate-400 hover:bg-indigo-500/10 hover:text-indigo-300",
}

export default function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-xl px-7 py-3 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
