import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { services } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { useQuote } from '../features/quotes/QuoteContext';

export function Services() {
  const [expanded, setExpanded] = useState<string[]>([]);
  const { selected, toggle } = useQuote();
  return <section id="servicios" className="section services"><div className="container">
    <div className="section-intro"><SectionHeading eyebrow="NUESTROS SERVICIOS" title="Diferentes desafíos. Un mismo aliado.">Cinco áreas que se complementan para acompañarte donde tu negocio lo necesita.</SectionHeading><span className="section-note">Una visión integral.<br />Soluciones conectadas.</span></div>
    <nav className="service-navigation" aria-label="Áreas de consultoría">{services.map(service => <a key={service.id} href={`#area-${service.id}`}>{service.title}</a>)}</nav>
    <div className="services-grid">{services.map(({ id, title, icon: Icon, description, items, image, benefit, longDescription, catalogItems, homeDescription, catalogSummary }, index) => {
      const isOpen = expanded.includes(title);
      return <article className="service-card" key={title} id={`area-${id}`}><img className="service-card__image" src={image} alt={`Imagen oficial de ${title}`} loading="lazy" width="640" height="360" /><div className="service-card__top"><span className="icon-box"><Icon size={25} strokeWidth={1.6} /></span><span className="service-card__category">CONSULTORÍA GEEK</span></div><h3>{title}</h3><p>{description}</p><div className="service-benefit"><strong>Lo que buscamos contigo</strong><p>{benefit}</p></div>
        <button className="text-button" aria-expanded={isOpen} aria-controls={`service-${index}`} onClick={() => setExpanded(current => isOpen ? current.filter(value => value !== title) : [...current, title])}> {isOpen ? 'Ocultar servicios' : 'Conoce el área'}{isOpen ? <Minus size={18} /> : <Plus size={18} />}</button>
        <div id={`service-${index}`} className="service-expanded" hidden={!isOpen}><h4>Detalles y alcance del servicio</h4><p>{longDescription}</p><p>{homeDescription}</p><p>{catalogSummary}</p><h4>Servicios del catálogo</h4><ul className="service-details">{catalogItems.map(item => <li key={item}>{item}</li>)}</ul><h4>También te acompañamos en</h4><ul className="service-details">{items.map(item => <li key={item}>{item}</li>)}</ul></div>
        <button className={`button service-quote ${selected.includes(id) ? 'button--outline' : ''}`} type="button" aria-pressed={selected.includes(id)} onClick={() => toggle(id)}>{selected.includes(id) ? 'Quitar de cotización' : 'Añadir a cotización'}</button>
      </article>;
    })}<aside className="service-invitation"><Spark /><h3>¿Por dónde empezar?</h3><p>Cuéntanos qué quieres lograr. Conversemos sobre el siguiente paso.</p><a href="#contacto">Conversemos</a></aside></div>
  </div></section>;
}

function Spark() { return <span className="invitation-spark" aria-hidden="true">✳</span>; }
