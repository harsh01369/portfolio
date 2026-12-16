/** The mark: a white H and K that share one upright, on black with a green edge. */
export default function HKLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label="Harsh Khetia">
      <rect x="1.25" y="1.25" width="29.5" height="29.5" rx="7" fill="#050606" stroke="#2dd4bf" strokeWidth="2.5" />
      <path transform="translate(16 16) scale(.88) translate(-16.2 -16)" fill="#ffffff" d="M4 7h4v7h4V7h4v18h-4v-7H8v7H4zM16 16l7-9h5.4l-7 9 7 9H23z" />
    </svg>
  );
}
