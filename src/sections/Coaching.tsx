import { Check, Sprout } from 'lucide-react';
import { coaching } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';

export function Coaching() {
  return <section id="coaching" className="section coaching"><div className="container"><SectionHeading eyebrow="COACHING CON GEEK" title="El crecimiento empieza contigo.">Acompañamiento para tus desafíos profesionales, empresariales y personales.</SectionHeading>
    <div className="coaching-grid">{coaching.map((item, index) => <article className={`coaching-card ${index === 1 ? 'coaching-card--featured' : ''}`} key={item.title}><Sprout size={28} strokeWidth={1.5} /><p className="coaching-card__subtitle">{item.subtitle}</p><h3>{item.title}</h3><ul>{item.items.map(text => <li key={text}><Check size={16} aria-hidden="true" /><span>{text}</span></li>)}</ul><a className="text-link" href="#contacto">Conversemos sobre ti</a></article>)}</div>
  </div></section>;
}
