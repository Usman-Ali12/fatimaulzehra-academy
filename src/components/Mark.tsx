/** Eight-pointed rub el hizb mark: the academy's emblem and list bullet. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M32 16l-4.686 4.686v6.628h-6.628L16 32l-4.686-4.686H4.686v-6.628L0 16l4.686-4.686V4.686h6.628L16 0l4.686 4.686h6.628v6.628L32 16zM16 11.8a4.2 4.2 0 100 8.4 4.2 4.2 0 000-8.4z"
      />
    </svg>
  );
}
