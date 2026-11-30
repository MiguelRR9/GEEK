import { AudioLines, HeartPulse, Mic2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export function DigitalChannel() {
  return <section id="canal-digital" className="section digital"><div className="container">
    <div className="section-intro"><SectionHeading eyebrow="CANAL DIGITAL" title="Conversaciones que abren posibilidades.">Un espacio de GEEK para profesionales, emprendedores y empresas.</SectionHeading><AudioLines className="digital__wave" size={78} strokeWidth={1} aria-hidden="true" /></div>
    <div className="digital-grid"><article className="program program--consultorio"><div className="program__art" aria-hidden="true"><div className="program__circle"><Mic2 size={70} strokeWidth={1.1} /></div><span className="program__art-label">UN ESPACIO PARA COMPARTIR</span><AudioLines className="program__sound" size={140} strokeWidth={0.7} /></div><div className="program__body"><span className="eyebrow">CONOCIMIENTO Y CONVERSACIÓN</span><h3>Consultorio Digital</h3><p>Entrevistas, cápsulas informativas y preguntas en vivo.</p><a className="text-link" href="#contacto">Consulta sobre el programa</a></div></article>
    <article className="program program--clinic"><div className="program__art" aria-hidden="true"><div className="program__circle"><HeartPulse size={74} strokeWidth={1.1} /></div><span className="program__art-label">TECNOLOGÍA QUE NOS ACERCA</span><div className="clinic-grid" /></div><div className="program__body"><span className="eyebrow">TECNOLOGÍA Y MEDICINA</span><h3>TecnoClínica</h3><p>Un espacio digital para conocer novedades del mundo tecnológico aplicadas a la medicina.</p><a className="text-link" href="#contacto">Consulta sobre el programa</a></div></article></div>
    <p className="resource-note">Composiciones ilustrativas. Recursos oficiales de los programas pendientes de incorporar.</p>
    <p className="channel-description">Es un espacio digital impulsado por GEEK para profesionales, emprendedores y empresas. El tríptico anuncia una ampliación de su grilla de programas para todo público; consulta con el equipo la programación disponible.</p>
  </div></section>;
}
