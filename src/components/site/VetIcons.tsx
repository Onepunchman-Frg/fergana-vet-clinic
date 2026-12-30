import type { ReactNode } from "react";

/**
 * Иконки услуг. Линии — цветом текста, второй тон — тот же цвет с прозрачностью.
 */
function Icon({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

const tone = { fill: "currentColor", fillOpacity: 0.28 };
const solid = { fill: "currentColor", stroke: "none" };

export type VetIcon = (props: { className?: string }) => ReactNode;

/** Сердце с лапкой. */
export const TreatmentIcon: VetIcon = ({ className }) => (
  <Icon className={className}>
    <path
      {...tone}
      d="M12 20.5C7 17 2.5 13.4 2.5 8.7A5.2 5.2 0 0 1 12 5.8a5.2 5.2 0 0 1 9.5 2.9C21.5 13.4 17 17 12 20.5z"
    />
    <g {...solid}>
      <ellipse cx="8.3" cy="10.7" rx="1.05" ry="1.35" transform="rotate(-22 8.3 10.7)" />
      <ellipse cx="10.7" cy="8.9" rx="1.05" ry="1.45" />
      <ellipse cx="13.3" cy="8.9" rx="1.05" ry="1.45" />
      <ellipse cx="15.7" cy="10.7" rx="1.05" ry="1.35" transform="rotate(22 15.7 10.7)" />
      <path d="M12 11.3c-1.6 0-3 1.7-3 3.1 0 1.2.9 1.7 1.7 1.5.5-.1.8-.2 1.3-.2s.8.1 1.3.2c.8.2 1.7-.3 1.7-1.5 0-1.4-1.4-3.1-3-3.1z" />
    </g>
  </Icon>
);

/** Шприц с каплей. */
export const VaccineIcon: VetIcon = ({ className }) => (
  <Icon className={className}>
    <path {...tone} d="M8.5 11l4.5 4.5-3.7 3.7c-.6.6-1.6.6-2.2 0l-2.3-2.3c-.6-.6-.6-1.6 0-2.2z" />
    <path d="M18 2l4 4M20 4l-3 3M9.3 19.2 19 9.5M14.5 5 4.8 14.7M12.5 3l8.5 8.5M5.9 18.1 2 22M11 8.5l1.8 1.8" />
    <path {...solid} d="M4.5 3.5s2.3 2.5 2.3 4.2a2.3 2.3 0 0 1-4.6 0c0-1.7 2.3-4.2 2.3-4.2z" />
  </Icon>
);

/** Скальпель и шов. */
export const SurgeryIcon: VetIcon = ({ className }) => (
  <Icon className={className}>
    <path {...tone} d="M11.5 9.5 18 3c2.6 2.6 2.8 6 .5 8.3L15.3 13.3z" />
    <path d="M13.4 11.4 4 20.8M11.5 9.5l3.8 3.8" />
    <path d="M11 20.5h10M13 18.8v3.4M16 18.8v3.4M19 18.8v3.4" />
  </Icon>
);

/** Микроскоп. */
export const LabIcon: VetIcon = ({ className }) => (
  <Icon className={className}>
    <path {...tone} d="M8 5.5 11.5 4l3.8 8.2-3.5 1.6z" />
    <path d="m8.7 3.9 2-.9.8 1M13.2 13.2l.8 1.7M14.3 8.5a6.2 6.2 0 0 1 1.2 11.5M5 20.5h15M6.5 16.5h6M9.5 16.5v4" />
  </Icon>
);

/** Косточка в рамке снимка. */
export const XrayIcon: VetIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M3 7.5V5.5A2.5 2.5 0 0 1 5.5 3h2M16.5 3h2A2.5 2.5 0 0 1 21 5.5v2M21 16.5v2a2.5 2.5 0 0 1-2.5 2.5h-2M7.5 21h-2A2.5 2.5 0 0 1 3 18.5v-2" />
    <path
      {...tone}
      strokeWidth="2.4"
      transform="translate(4 4) scale(.667)"
      d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"
    />
  </Icon>
);

/** Экран аппарата УЗИ. */
export const UltrasoundIcon: VetIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="2.5" y="3" width="19" height="14" rx="2.5" />
    <path {...tone} d="M12 5.8 7.2 13a9 9 0 0 0 9.6 0z" />
    <path d="M12 17v3.5M8 20.5h8" />
  </Icon>
);
