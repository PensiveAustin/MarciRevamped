/** Small inline brand glyphs (simplified shapes, drawn here; no external icon packs). */
export function SocialIcon({ name }: { name: "facebook" | "instagram" | "linkedin" | "yelp" }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;
  if (name === "facebook")
    return (
      <svg {...common} fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8z" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg {...common} fill="currentColor">
        <rect x="3.5" y="9" width="3.6" height="11.5" />
        <circle cx="5.3" cy="5.3" r="2" />
        <path d="M10 9h3.4v1.6c.5-1 1.8-1.9 3.6-1.9 3.5 0 4 2.3 4 5.3v6.5h-3.6v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.9H10z" />
      </svg>
    );
  return (
    <svg {...common} fill="currentColor">
      <g transform="translate(12 12)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="0" cy="-5.2" rx="2.1" ry="4.6" transform={`rotate(${r})`} />
        ))}
      </g>
    </svg>
  );
}
