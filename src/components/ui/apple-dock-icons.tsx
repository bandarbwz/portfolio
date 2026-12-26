"use client";

export function MonochromeTerminalIcon({ isLight = false }: { isLight?: boolean }) {
  const stroke = isLight ? "#171615" : "#f2f2f7";
  return (
    <svg viewBox="0 0 64 64" className="size-7" aria-hidden="true">
      <path
        d="M16 22l10 8-10 8"
        fill="none"
        stroke={stroke}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="31"
        y1="38"
        x2="46"
        y2="38"
        stroke={stroke}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MonochromeSettingsIcon({ isLight = false }: { isLight?: boolean }) {
  const color = isLight ? "#171615" : "#d1d1d6";
  return (
    <svg viewBox="0 0 64 64" className="size-8" aria-hidden="true">
      <g transform="translate(32 32)" fill="none" stroke={color} strokeWidth="2.5">
        <circle r="19" strokeDasharray="3.5 3.5" />
        <circle r="13" />
        <circle r="6" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-6"
            x2="0"
            y2="-13"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>
    </svg>
  );
}

export function MonochromeSafariIcon({ isLight = false }: { isLight?: boolean }) {
  const color = isLight ? "#171615" : "#e5e5ea";
  return (
    <svg viewBox="0 0 64 64" className="size-8" aria-hidden="true">
      <circle
        cx="32"
        cy="32"
        r="21"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
      />
      <circle
        cx="32"
        cy="32"
        r="17"
        fill="none"
        stroke={color}
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="1.5 3.5"
      />
      <polygon points="32,15 37,32 32,29 27,32" fill={color} />
      <polygon
        points="32,49 37,32 32,35 27,32"
        fill={color}
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function MonochromePhotosIcon({ isLight = false }: { isLight?: boolean }) {
  const color = isLight ? "#171615" : "#e5e5ea";
  return (
    <svg viewBox="0 0 64 64" className="size-8" aria-hidden="true">
      <g transform="translate(32 32)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <ellipse
            key={deg}
            rx="5.5"
            ry="11"
            cy="-11"
            fill={color}
            fillOpacity={i % 2 === 0 ? 0.85 : 0.45}
            transform={`rotate(${deg})`}
          />
        ))}
      </g>
    </svg>
  );
}

export function MonochromeMailIcon({ isLight = false }: { isLight?: boolean }) {
  const color = isLight ? "#171615" : "#f2f2f7";
  return (
    <svg viewBox="0 0 64 64" className="size-7" aria-hidden="true">
      <rect
        x="11"
        y="18"
        width="42"
        height="28"
        rx="5"
        fill="none"
        stroke={color}
        strokeWidth="3"
      />
      <path
        d="M13 21l19 14 19-14"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
