/* Logo oficial (PNG original, WebP claro/escuro em /fotos):
   a versão é trocada por contexto no CSS (.logo-img-light/.logo-img-dark):
   clara sobre fundos escuros (hero aberto, rodapé, brand plate),
   escura sobre fundos claros (cabeçalho após rolar, cards). */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span className={`logo-mark ${className}`} aria-hidden="true">
      <img className="logo-img logo-img-light" src="/fotos/marca-clara.webp" alt="" width={160} height={160} />
      <img className="logo-img logo-img-dark" src="/fotos/marca-escura.webp" alt="" width={160} height={160} />
    </span>
  );
}

export function LogoWordmark() {
  return (
    <span className="logo-wordmark">
      <img className="logo-img logo-img-light" src="/fotos/logo-clara.webp" alt="Igreja Amor e Fé" width={967} height={160} />
      <img className="logo-img logo-img-dark" src="/fotos/logo-escura.webp" alt="" aria-hidden="true" width={967} height={160} />
    </span>
  );
}
