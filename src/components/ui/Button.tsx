import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: ReactNode;
  children?: ReactNode;
}

const variants = {
  primary: "bg-white text-black hover:bg-cyan-100 shadow-[0_0_36px_rgba(255,255,255,0.18)]",
  secondary: "border border-white/12 bg-white/[0.06] text-white hover:bg-white/[0.1]",
  ghost: "text-white/72 hover:bg-white/[0.07] hover:text-white",
  danger: "border border-red-400/25 bg-red-500/10 text-red-100 hover:bg-red-500/18",
};

export function Button({ variant = "secondary", icon, className = "", children, ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 25 }}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyanx/50 disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </motion.button>
  );
}
