import React from "react";
import clsx from "clsx";

export function Badge({ className, children, variant = "default", ...props }) {
  const baseStyle = "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors";

  const variants = {
    default: "bg-sky-600 text-white hover:bg-sky-700",
    secondary: "bg-sky-100 text-sky-700",
    outline: "border border-gray-300 text-gray-700",
  };

  return (
    <span className={clsx(baseStyle, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
