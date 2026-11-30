export function Brand({ inverse = false }: { inverse?: boolean }) {
  return <a className={`brand ${inverse ? 'brand--inverse' : ''}`} href="#inicio" aria-label="GEEK, ir al inicio">
    <span className="brand__name">GEEK<span className="brand__period">.</span></span>
    <span className="brand__caption">Espacio para logotipo original</span>
  </a>;
}
