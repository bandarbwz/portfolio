"use client";

export function AppleTerminalIcon() {
  return (
    <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="term-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c2d30" />
          <stop offset="100%" stopColor="#141517" />
        </linearGradient>
        <linearGradient id="term-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5e5ea" />
          <stop offset="100%" stopColor="#8e8e93" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#term-rim)" />
      <rect x="2.5" y="2.5" width="59" height="59" rx="12" fill="url(#term-bg)" />
      <path
        d="M16 21l9 7-9 7"
        fill="none"
        stroke="#f5f5f7"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="29"
        y1="35"
        x2="40"
        y2="35"
        stroke="#f5f5f7"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AppleSettingsIcon() {
  return (
    <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="set-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d1d1d6" />
          <stop offset="100%" stopColor="#8e8e93" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#set-bg)" />
      <circle cx="32" cy="32" r="21" fill="#3a3a3c" />
      <g fill="#d1d1d6" transform="translate(32 32)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect
            key={deg}
            x="-3"
            y="-20"
            width="6"
            height="8"
            rx="1.5"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="13" fill="#e5e5ea" />
        <circle r="7.5" fill="#48484a" />
        <circle r="3.5" fill="#aeaeb2" />
      </g>
    </svg>
  );
}

export function AppleFilesIcon() {
  return (
    <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="files-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e5e5ea" />
        </linearGradient>
        <linearGradient id="folder-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ac8fa" />
          <stop offset="100%" stopColor="#007aff" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#files-bg)" />
      <path
        d="M12 20a4 4 0 0 1 4-4h10.5l3.5 4H48a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V20Z"
        fill="#0066cc"
      />
      <rect
        x="12"
        y="22"
        width="40"
        height="28"
        rx="4"
        fill="url(#folder-blue)"
      />
    </svg>
  );
}

export function ApplePhotosAwardIcon() {
  return (
    <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#ffffff" />
      <g transform="translate(32 32)" opacity="0.9">
        <ellipse rx="6.5" ry="12" cy="-11" fill="#ff3b30" />
        <ellipse
          rx="6.5"
          ry="12"
          cy="-11"
          fill="#ff9500"
          transform="rotate(45)"
        />
        <ellipse
          rx="6.5"
          ry="12"
          cy="-11"
          fill="#ffcc00"
          transform="rotate(90)"
        />
        <ellipse
          rx="6.5"
          ry="12"
          cy="-11"
          fill="#34c759"
          transform="rotate(135)"
        />
        <ellipse
          rx="6.5"
          ry="12"
          cy="-11"
          fill="#00c7be"
          transform="rotate(180)"
        />
        <ellipse
          rx="6.5"
          ry="12"
          cy="-11"
          fill="#007aff"
          transform="rotate(225)"
        />
        <ellipse
          rx="6.5"
          ry="12"
          cy="-11"
          fill="#5856d6"
          transform="rotate(270)"
        />
        <ellipse
          rx="6.5"
          ry="12"
          cy="-11"
          fill="#af52de"
          transform="rotate(315)"
        />
      </g>
    </svg>
  );
}

export function AppleMailIcon() {
  return (
    <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="mail-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#42b4ff" />
          <stop offset="100%" stopColor="#0a74ff" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#mail-bg)" />
      <rect x="12" y="19" width="40" height="26" rx="3.5" fill="#ffffff" />
      <path
        d="M13 20.5 32 35l19-14.5"
        fill="none"
        stroke="#c7d8ea"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 43.5 25 32M51 43.5 39 32"
        fill="none"
        stroke="#dce7f2"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
