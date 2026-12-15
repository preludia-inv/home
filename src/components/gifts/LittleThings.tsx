export function Heart({ color = "#ed544f" }: { color?: string }) {
  return (
    <path
      d="M0 24Q-34 3-26-13Q-17-31 0-13Q17-31 26-13Q34 3 0 24"
      fill={color}
    />
  );
}
export function Eyes({
  smile = false,
  ink = "#4b2223",
}: {
  smile?: boolean;
  ink?: string;
}) {
  return (
    <g>
      {[-1, 1].map((i) => (
        <g key={i} transform={"scale(" + i + " 1)"}>
          <ellipse cx="32" cy="12" rx="11" ry="6" fill="#ff9682" />
          {smile ? (
            <path
              d="M12 4q9-16 17 0"
              strokeWidth="4"
              fill="none"
              stroke={ink}
              strokeLinecap="round"
            />
          ) : (
            <>
              <ellipse cx="20" rx="5" ry="8" fill={ink} />
              <circle cx="21" cy="-3" r="1.8" fill="#fff" />
            </>
          )}
        </g>
      ))}
      <path
        d="M-7 8q7 11 14 0"
        strokeWidth="3.5"
        stroke={ink}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}
export function Twinkles({ color = "#fff8c0" }: { color?: string }) {
  return (
    <g fill={color}>
      {Array.from({ length: 23 }, (_, i) => (
        <path
          key={i}
          className="gift-glow"
          style={{ animationDelay: -i * 0.17 + "s" }}
          transform={
            "translate(" +
            (32 + ((i * 101) % 740)) +
            " " +
            (30 + ((i * 177) % 520)) +
            ") scale(" +
            ((i % 3) + 1) * 0.34 +
            ")"
          }
          d="M0-18Q2-1 12 0Q2 1 0 18Q-2 1-12 0Q-2-1 0-18"
        />
      ))}
    </g>
  );
}
