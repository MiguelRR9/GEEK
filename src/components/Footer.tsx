import { Brand } from './Brand';
import { company, navigation, services } from '../data/content';

export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer__grid"><div><Brand inverse /><p>Estrategia, gestión y tecnología.<br />Conectadas para crecer.</p><span className="footer__tagline">Let’s be better.</span></div><div><h2>Explora GEEK</h2><nav aria-label="Navegación del pie">{navigation.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}<a href="#contacto">Contacto</a></nav></div><div><h2>Nuestros servicios</h2><nav aria-label="Servicios del pie">{services.map(item => <a href="#servicios" key={item.title}>{item.title}</a>)}</nav></div><div><h2>Sigamos en contacto</h2><a href={company.whatsapp} target="_blank" rel="noreferrer">{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><a href={company.website} target="_blank" rel="noreferrer">Sitio actual de GEEK</a></div></div><div className="footer__bottom"><span>© {new Date().getFullYear()} GEEK. Todos los derechos reservados.</span><a href="#inicio">Volver al inicio</a></div></div></footer>;
}
