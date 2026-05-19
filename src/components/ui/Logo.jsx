export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Skalable logo">
      <rect x="2" y="22" width="6" height="8" rx="1.5" fill="#2563EB" opacity="0.5" />
      <rect x="10" y="16" width="6" height="14" rx="1.5" fill="#2563EB" opacity="0.75" />
      <rect x="18" y="10" width="6" height="20" rx="1.5" fill="#2563EB" />
      <rect x="26" y="4" width="4" height="26" rx="1.5" fill="#3B82F6" />
    </svg>
  )
}
