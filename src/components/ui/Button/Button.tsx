
import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Button.css";

/* ================================
   Button Component Props
================================ */
type ButtonProps = {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "danger-outline"
    | "ghost";
  fullWidth?: boolean;
  disabled?: boolean;
  to?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
};

/* ================================
   Button Component
================================ */
export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  disabled = false,
  to,
  onClick,
  className = "",
  type = "button",
}: ButtonProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const isRTL = lang === "ar";

  /* Compute CSS classes */
  const classes = [
    "btn",
    `btn-${variant}`,
    fullWidth && "full-width",
    disabled && "disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  /* Render Link if `to` prop is provided */
  if (to) {
    const localizedTo = to.startsWith(`/${lang}`)
      ? to
      : `/${lang}${to.startsWith("/") ? to : `/${to}`}`;

    return (
      <Link
        to={disabled ? "#" : localizedTo}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }

          onClick?.();
        }}
        className={classes}
        aria-disabled={disabled}
      >
        <span className={isRTL ? "rtl" : ""}>{children}</span>
      </Link>
    );
  }

  /* Default: render HTML button */
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classes}
      type={type}
    >
      <span className={isRTL ? "rtl" : ""}>{children}</span>
    </button>
  );
}