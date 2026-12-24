interface LogoProps {
  className?: string;
}

export function Logo({ className = "h-8 w-8" }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="268 308 1119 1132"
      role="img"
      aria-label="Naresh Kumar G"
      className={className}
    >
      <path
        fill="currentColor"
        style={{ transition: "fill 300ms ease" }}
        d="M422 468H652L992 869V468H1233V1278H1001L661 877V1278H422Z"
      />
      <path
        fill="#D9432B"
        d="M268 308H502V335H294V543H268ZM1387 1440H1153V1413H1360V1205H1387Z"
      />
    </svg>
  );
}
