export function Brand({ inverse = false }: { inverse?: boolean }) {
  return <a className={`brand ${inverse ? 'brand--inverse' : ''}`} href="#inicio" aria-label="GEEK, ir al inicio">
    <img className="brand__logo" src={`/assets/geek/${inverse ? 'logo_blanco.png' : 'logo.png'}`} alt="GEEK — Let’s be better" width="1080" height="402" />
  </a>;
}
