import { SectionHeading } from '../components/SectionHeading';

export function About() {
  return <section id="nosotros" className="section about"><div className="container about__layout">
    <div className="about__visual"><span className="eyebrow">NUESTRA FORMA DE VER EL MUNDO</span><p>Buenas ideas.<br />Mejores conexiones.<br /><em>Más posibilidades.</em></p><div className="about__rings" aria-hidden="true"><span /><span /><span /></div><span className="about__visual-caption">GEEK · Let’s be better</span></div>
    <div className="about__copy"><SectionHeading eyebrow="QUIÉNES SOMOS" title="Un aliado para lo que viene." /><p>Somos una consultora multidisciplinaria que acompaña a profesionales y empresas en su crecimiento, integrando estrategia comercial, gestión administrativa y transformación digital.</p><p>Nuestro compromiso es acompañarte con soluciones estratégicas, creativas y tecnológicas que impulsen tu crecimiento.</p><div className="about__statement">En GEEK creemos que cada negocio tiene el potencial de ser mejor.</div><a className="text-link" href="#contacto">Conozcamos tu próximo desafío</a></div>
  </div></section>;
}
