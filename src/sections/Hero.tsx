import { CircleCheck, Compass, Layers3, Sparkles } from 'lucide-react';

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title"><div className="container hero__layout">
    <div className="hero__copy"><p className="eyebrow">ESTRATEGIA. PERSONAS. TECNOLOGÍA.</p>
      <h1 id="hero-title">Tu siguiente paso.<br /><span>Lo construimos</span><br />contigo.</h1>
      <p className="hero__description">Somos GEEK. Conectamos estrategia comercial, gestión y transformación digital para acompañar el crecimiento de tu negocio.</p>
      <div className="button-group"><a className="button" href="#servicios">Explora nuestros servicios</a><a className="button button--outline" href="#contacto">Hablemos de tu proyecto</a></div>
      <div className="hero__signature"><span className="signature-line" /> Let’s be better <span className="hero__signature-detail">Juntos, podemos llegar más lejos.</span></div>
    </div>
    <div className="hero-art" role="img" aria-label="Composición conceptual: estrategia, gestión y tecnología conectadas alrededor del crecimiento">
      <div className="hero-art__grid" /><div className="orbit orbit--outer" /><div className="orbit orbit--inner" />
      <div className="art-label"><span className="art-label__line" /> IDEAS QUE SE CONECTAN</div>
      <div className="art-core"><Sparkles size={36} strokeWidth={1.3} /><span>El potencial<br />de tu negocio.</span><small>NUESTRO PUNTO DE PARTIDA</small></div>
      <div className="art-card art-card--strategy"><Compass /><span>Estrategia<strong>Una dirección clara.</strong></span></div>
      <div className="art-card art-card--management"><Layers3 /><span>Gestión<strong>Cada pieza en su lugar.</strong></span></div>
      <div className="art-card art-card--tech"><CircleCheck /><span>Tecnología<strong>Nuevas posibilidades.</strong></span></div>
      <div className="art-footer"><span>GEEK / CONEXIONES QUE IMPULSAN</span><span>+</span></div>
    </div>
  </div><div className="hero-strip"><div className="container hero-strip__inner"><span>Una mirada integral para tu negocio</span><span>Estrategia comercial</span><span>Gestión administrativa</span><span>Transformación digital</span></div></div></section>;
}
