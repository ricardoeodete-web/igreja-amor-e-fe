/* Logo oficial (vetorial): círculo + "A" + cruz.
   As cores vêm de currentColor nos traços via CSS (.logo-* no index.css):
   círculo = --logo-circle, símbolo = --logo-shape (custom properties locais). */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`logo-mark ${className}`} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle className="logo-circle" cx="32" cy="32" r="30" />
      <path className="logo-shape" d="M32 16.5 49.5 43.5H40.2L32 31.8l-8.2 11.7h-9.3Z" />
      <path className="logo-cross" d="M32 6.8v8.7M26.6 10.6h10.8" fill="none" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function LogoWordmark() {
  return (
    <span className="logo-wordmark">
      <LogoMark />
      <span className="logo-word">
        <span className="logo-name-light">Igreja</span> <strong>Amor e Fé</strong>
      </span>
    </span>
  );
}
