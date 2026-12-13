/** Original line icons for the "More to Learn" circles. Drawn for this site, no third-party artwork. */
export type IconName = "quran" | "qaida" | "kalma" | "duas" | "namaz" | "tafseer" | "questions" | "madani" | "names" | "translation" | "taleem";

export function ResourceIcon({ name, className = "" }: { name: IconName; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <g {...common}>
        {name === "quran" && (
          <>
            <path d="M8 12c6-2 12-1 16 2 4-3 10-4 16-2v16c-6-2-12-1-16 2-4-3-10-4-16-2z" />
            <path d="M24 14v16M16 41l8-11 8 11M14 41h20" />
          </>
        )}
        {name === "qaida" && (
          <>
            <path d="M12 7h22a2 2 0 0 1 2 2v30a2 2 0 0 1-2 2H12z" />
            <path d="M17 7v34M27 14v13M21 32c0 3 3 4.5 6 4.5s6-1.5 6-4.500" />
            <circle cx="27" cy="40" r=".8" fill="currentColor" />
          </>
        )}
        {name === "kalma" && (
          <g transform="translate(-5 -4) scale(.9)">
            <path d="M28 8a13 13 0 1 0 9 22 10.5 10.5 0 0 1-9-22z" />
            <path d="M37 11l.9 2.3 2.4.2-1.8 1.6.6 2.4-2.1-1.3-2.1 1.3.6-2.4-1.8-1.6 2.4-.2z" />
          </g>
        )}
        {name === "duas" && (
          <>
            <path d="M6 24c2 9 9 15 18 15s16-6 18-15" />
            <path d="M12 26c-1-5 0-9 2-12M20 29c-1-6-1-11 0-16M28 29c1-6 1-11 0-16M36 26c1-5 0-9-2-12" />
            <path d="M24 5v6M21 8h6" />
          </>
        )}
        {name === "namaz" && (
          <>
            <path d="M12 9h24v30H12z" />
            <path d="M18 35V23a6 6 0 0 1 12 0v12" />
            <path d="M16 9V5M24 9V5M32 9V5M16 39v4M24 39v4M32 39v4" />
          </>
        )}
        {name === "tafseer" && (
          <>
            <path d="M5 11c5-2 11-1 15 2v21c-4-3-10-4-15-2z" />
            <path d="M20 13c4-3 10-4 15-2v9" />
            <circle cx="33" cy="31" r="6" />
            <path d="M37.5 35.500L43 41" />
          </>
        )}
        {name === "questions" && <path d="M7 9h34v23H25l-9 9v-9H7z" />}
      </g>
      {name === "kalma" && (
        <text x="32" y="43" textAnchor="middle" fontSize="22" fill="currentColor" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>
          6
        </text>
      )}
      {name === "questions" && (
        <text x="24" y="28" textAnchor="middle" fontSize="19" fill="currentColor" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>
          ?
        </text>
      )}
    </svg>
  );
}
