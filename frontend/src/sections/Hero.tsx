export function Hero() {
  return <section className="hero" aria-labelledby="hero-title"><div className="container hero__layout">
    <div className="hero__copy"><p className="eyebrow">ESTRATEGIA. PERSONAS. TECNOLOGÍA.</p>
      <h1 id="hero-title">Tu siguiente paso.<br /><span>Lo construimos</span><br />contigo.</h1>
      <p className="hero__description">Impulsamos el crecimiento de tu negocio con estrategia, gestión y tecnología. Conectamos estrategia comercial, gestión administrativa y transformación digital en un sistema simple, práctico y medible para que tu empresa avance con claridad.</p>
      <div className="button-group"><a className="button" href="#servicios">Explora nuestros servicios</a><a className="button button--outline" href="#contacto">Hablemos de tu proyecto</a></div>
      <div className="hero__signature"><span className="signature-line" /> Let’s be better <span className="hero__signature-detail">Juntos, podemos llegar más lejos.</span></div>
      <div className="hero-metrics" aria-label="Pilares de GEEK"><div><strong>3</strong><span>pilares conectados</span></div><div><strong>5</strong><span>áreas de consultoría</span></div><div><strong>1</strong><span>objetivo: crecer</span></div></div>
    </div>
    <div className="hero-photo">
      <img src="/assets/geek/trabajo_equipo.webp" alt="Trabajo colaborativo, fotografía publicada en la web oficial de GEEK" width="1140" height="590" fetchPriority="high" />
      <div className="hero-photo__veil" /><div className="hero-photo__caption"><span>UN SOLO EQUIPO</span><p>El potencial es tuyo.<br /><strong>El siguiente paso, juntos.</strong></p></div>
      <div className="hero-photo__tag">Estrategia + Gestión + Tecnología</div>
    </div>
  </div><div className="hero-strip"><div className="container hero-strip__inner"><span>Una mirada integral para tu negocio</span><span>Estrategia comercial</span><span>Gestión administrativa</span><span>Transformación digital</span></div></div></section>;
}
