import React from "react";

export function CakraLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#8B1E2B" />
      <circle
        cx="20"
        cy="20"
        r="11.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeOpacity="0.35"
      />
      <path
        d="M20 8.5A11.5 11.5 0 0 1 31.5 20H24a4 4 0 0 0-4-4V8.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M20 31.5A11.5 11.5 0 0 1 8.5 20H16a4 4 0 0 0 4 4v7.5Z"
        fill="#F5D0D5"
      />
      <circle cx="20" cy="20" r="2.6" fill="#FFFFFF" />
    </svg>
  );
}
