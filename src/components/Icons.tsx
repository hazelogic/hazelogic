import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M5.75 4.5h5.75v5.75" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="8" cy="8" r="5.75" />
      <path d="M2.5 8h11" />
      <path d="M8 2.25c1.65 1.7 2.45 3.62 2.45 5.75S9.65 12.05 8 13.75C6.35 12.05 5.55 10.13 5.55 8S6.35 3.95 8 2.25Z" />
    </svg>
  );
}

export function GithubIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8 1.75a6.25 6.25 0 0 0-1.976 12.18c.312.057.426-.135.426-.3 0-.149-.005-.543-.008-1.065-1.734.377-2.1-.836-2.1-.836-.284-.72-.692-.912-.692-.912-.566-.387.043-.379.043-.379.626.044.955.643.955.643.556.952 1.458.677 1.814.518.056-.403.218-.678.396-.834-1.384-.158-2.84-.692-2.84-3.08 0-.68.243-1.236.642-1.672-.065-.158-.278-.791.06-1.649 0 0 .524-.168 1.716.639a5.97 5.97 0 0 1 3.124 0c1.191-.807 1.714-.639 1.714-.639.34.858.126 1.491.062 1.649.4.436.64.992.64 1.672 0 2.394-1.458 2.92-2.846 3.074.224.193.423.573.423 1.155 0 .834-.007 1.506-.007 1.711 0 .167.112.361.43.3A6.25 6.25 0 0 0 8 1.75Z"
      />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.25" y="3.5" width="11.5" height="9" rx="1.25" />
      <path d="m2.75 4.25 5.25 4 5.25-4" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m3 4.5 3 3 3-3" />
    </svg>
  );
}

export function OrbitalMarkIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="13" cy="11" r="5.25" strokeOpacity={0.95} />
      <circle cx="10.7" cy="12.6" r="4.6" fill="#030304" stroke="none" />
      <circle cx="17.2" cy="7.2" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3.5 6.5h13" />
      <path d="M3.5 13.5h13" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m5 5 10 10" />
      <path d="m15 5-10 10" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m3.5 8.25 3 3 6-6.5" />
    </svg>
  );
}

