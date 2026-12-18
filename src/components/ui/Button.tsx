"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "dark";

interface CommonProps {
  variant?: Variant;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
  href?: string;
}

type ButtonProps = CommonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    | "className"
    | "onDrag"
    | "onDragStart"
    | "onDragEnd"
    | "onAnimationStart"
    | "onAnimationEnd"
    | "onAnimationIteration"
  >;

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "bg-action text-white hover:bg-pressed active:bg-pressed",
  secondary: "bg-white text-ink border border-ink hover:bg-page",
  dark: "bg-ink text-white hover:bg-black",
};

export function Button({
  variant = "primary",
  fullWidth,
  children,
  className = "",
  href,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 h-12 lg:h-11 px-5 font-bold text-[15px] transition-colors",
    disabled ? "bg-status-grey-bg text-status-grey-text cursor-not-allowed" : VARIANT_CLASS[variant],
    fullWidth ? "w-full" : "",
    className,
  ].join(" ");

  const motionProps = disabled
    ? {}
    : { whileTap: { scale: 0.98 }, transition: { duration: 0.15, ease: "easeOut" as const } };

  if (href) {
    return (
      <motion.div {...motionProps} className={fullWidth ? "w-full" : "inline-block"}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button className={classes} disabled={disabled} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
}
