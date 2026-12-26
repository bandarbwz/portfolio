"use client";

export function AppleTerminalIcon() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="apple-term-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f2f7" />
          <stop offset="50%" stopColor="#aeaeb2" />
          <stop offset="100%" stopColor="#636366" />
        </linearGradient>
        <linearGradient id="apple-term-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c2c2e" />
          <stop offset="100%" stopColor="#141416" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="26" fill="url(#apple-term-rim)" />
      <rect x="4" y="4" width="112" height="112" rx="22" fill="url(#apple-term-bg)" />
      <path
        d="M28 38l18 13-18 13"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="54"
        y1="64"
        x2="76"
        y2="64"
        stroke="#ffffff"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AppleCalendarIcon({
  weekday = "SAT",
  day = "26",
}: {
  weekday?: string;
  day?: string | number;
}) {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="apple-cal-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff5147" />
          <stop offset="100%" stopColor="#e02e24" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="26" fill="#ffffff" />
      <path
        d="M0 26C0 11.64 11.64 0 26 0h68c14.36 0 26 11.64 26 26v12H0V26Z"
        fill="url(#apple-cal-top)"
      />
      <text
        x="60"
        y="27"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="18"
        fontWeight="700"
        fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
      >
        {weekday}
      </text>
      <text
        x="60"
        y="94"
        textAnchor="middle"
        fill="#1c1c1e"
        fontSize="58"
        fontWeight="500"
        fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
      >
        {day}
      </text>
    </svg>
  );
}

export function AppleSafariIcon() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="apple-saf-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ac8fa" />
          <stop offset="100%" stopColor="#0066ff" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="26" fill="#ffffff" />
      <circle cx="60" cy="60" r="48" fill="url(#apple-saf-bg)" />
      <circle
        cx="60"
        cy="60"
        r="43"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2"
        strokeDasharray="2 5.5"
      />
      <polygon points="60,22 70,60 60,54 50,60" fill="#ff3b30" />
      <polygon points="60,98 70,60 60,66 50,60" fill="#ffffff" />
      <circle cx="60" cy="60" r="4" fill="#d1d1d6" />
    </svg>
  );
}

export function ApplePhotosIcon() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      <rect width="120" height="120" rx="26" fill="#ffffff" />
      <g transform="translate(60 60)" opacity="0.92">
        <ellipse rx="11.5" ry="22" cy="-21" fill="#ff3b30" />
        <ellipse rx="11.5" ry="22" cy="-21" fill="#ff9500" transform="rotate(45)" />
        <ellipse rx="11.5" ry="22" cy="-21" fill="#ffcc00" transform="rotate(90)" />
        <ellipse rx="11.5" ry="22" cy="-21" fill="#34c759" transform="rotate(135)" />
        <ellipse rx="11.5" ry="22" cy="-21" fill="#00c7be" transform="rotate(180)" />
        <ellipse rx="11.5" ry="22" cy="-21" fill="#007aff" transform="rotate(225)" />
        <ellipse rx="11.5" ry="22" cy="-21" fill="#5856d6" transform="rotate(270)" />
        <ellipse rx="11.5" ry="22" cy="-21" fill="#af52de" transform="rotate(315)" />
      </g>
    </svg>
  );
}

export function AppleMailIcon() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="apple-mail-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ec4ff" />
          <stop offset="100%" stopColor="#0a74ff" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="26" fill="url(#apple-mail-bg)" />
      <rect x="20" y="34" width="80" height="52" rx="7" fill="#ffffff" />
      <path
        d="M22 37l38 28 38-28"
        fill="none"
        stroke="#b8d0eb"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 83l24-21M98 83L74 62"
        fill="none"
        stroke="#d6e4f3"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
