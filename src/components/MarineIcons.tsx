import type { SVGProps } from 'react';

/**
 * Icono minimalista de salmón en trazo fino, alineado con el lenguaje visual marino.
 */
export function SalmonLineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 16c5.5-7 14-10.5 23-8.5 5 1.1 9.8 4 14.5 8.5-4.7 4.5-9.5 7.4-14.5 8.5C19 26.5 10.5 23 5 16Z" />
      <path d="M40.5 14.2 45 9.5v13l-4.5-4.7" />
      <circle cx="15" cy="14.5" r="1.4" fill="currentColor" stroke="none" />
      <path d="M21 10.5c1.5 3.6 1.5 7.4 0 11" />
    </svg>
  );
}
