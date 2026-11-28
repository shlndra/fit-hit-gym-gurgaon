export function BrandEmblem({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#111318" />
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="13"
        stroke="#D9232D"
        strokeWidth="2.5"
      />
      <rect x="12" y="21" width="6" height="22" rx="2" fill="#D9232D" />
      <rect x="20" y="16" width="5.5" height="32" rx="2" fill="#FFFFFF" />
      <rect x="25.5" y="28.5" width="13" height="7" rx="1.5" fill="#D9232D" />
      <rect x="38.5" y="16" width="5.5" height="32" rx="2" fill="#FFFFFF" />
      <rect x="46" y="21" width="6" height="22" rx="2" fill="#D9232D" />
    </svg>
  );
}
