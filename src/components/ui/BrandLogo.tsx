import React from "react";

export function BrandLogo({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#111113" />
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="7.25" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      {/* Architectural monogram B + C */}
      <path
        d="M9 10.5H15.2C17.4 10.5 18.8 11.7 18.8 13.7C18.8 15.1 18 16.1 16.7 16.5C18.3 16.9 19.3 18.1 19.3 19.8C19.3 22 17.7 23.5 15.1 23.5H9V10.5ZM11.7 15.6H14.6C15.6 15.6 16.2 15.1 16.2 14.2C16.2 13.3 15.6 12.8 14.6 12.8H11.7V15.6ZM11.7 21.2H14.9C16 21.2 16.6 20.6 16.6 19.6C16.6 18.6 16 17.9 14.9 17.9H11.7V21.2Z"
        fill="#FFFFFF"
      />
      <path
        d="M27.3 14.3C26.7 13.3 25.8 12.8 24.7 12.8C22.9 12.8 21.8 14.2 21.8 17C21.8 19.8 22.9 21.2 24.7 21.2C25.8 21.2 26.7 20.7 27.3 19.7L29.5 21C28.4 22.7 26.8 23.7 24.6 23.7C21.1 23.7 19 21.2 19 17C19 12.8 21.1 10.3 24.6 10.3C26.8 10.3 28.4 11.3 29.5 13L27.3 14.3Z"
        fill="#FFFFFF"
      />
      {/* Signature cobalt precision pixel */}
      <rect x="25.5" y="25.5" width="4" height="4" rx="1" fill="#3B82F6" />
    </svg>
  );
}
