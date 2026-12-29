import React from "react";

interface PulseDividerProps {
  tone?: "light" | "dark" | "teal" | "gold";
  className?: string;
}

/**
 * Subtle ECG heartbeat divider echoing the Yatra Pulse hummingbird & pulse logo.
 */
export function PulseDivider({
  tone = "teal",
  className = "",
}: PulseDividerProps) {
  const stroke =
    tone === "gold"
      ? "#E0AE0A"
      : tone === "dark"
      ? "#002050"
      : tone === "light"
      ? "#FFFFFF"
      : "#008B99";

  const accent = tone === "gold" ? "#00A8B5" : "#E0AE0A";

  return (
    <div
      className={`inline-flex items-center gap-2 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 24"
        fill="none"
        className="h-5 w-24 shrink-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 13H32L39 4L47 21L55 7L61 16L66 13H118"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="114" cy="13" r="3" fill={accent} />
      </svg>
    </div>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.16 1.6 5.97L0 24l6.26-1.64a11.93 11.93 0 0 0 5.8 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41ZM12.06 21.82h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.89 9.89 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.02c0 5.47-4.46 9.86-9.96 9.86Zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}
