/* ============================================================
   ORNAMENT — small reusable gold flourish (used in headers/footer)
   ============================================================ */
function Flourish({ className = "" }) {
  return (
    <svg viewBox="0 0 200 24" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M2 12 H78" />
        <path d="M122 12 H198" />
        <path d="M86 12 q6 -8 14 0 q6 8 14 0" />
        <circle cx="100" cy="12" r="1.6" fill="currentColor" />
        <circle cx="78" cy="12" r="1.2" fill="currentColor" />
        <circle cx="122" cy="12" r="1.2" fill="currentColor" />
      </g>
    </svg>
  );
}
