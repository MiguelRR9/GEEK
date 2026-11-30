import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { services } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';

export function Services() {
  const [expanded, setExpanded] = useState<string[]>([]);
  return <section id="servicios" className="section services"><div className="container">
    <div className="section-intro"><SectionHeading eyebrow="NUESTROS SERVICIOS" title="Diferentes desafíos. Un mismo aliado.">Cinco áreas que se complementan para acompañarte donde tu negocio lo necesita.</SectionHeading><span className="section-note">Una visión integral.<br />Soluciones conectadas.</span></div>
    <div className="services-grid">{services.map(({ title, icon: Icon, description, items }, index) => {
      const isOpen = expanded.includes(title);
      return <article className="service-card" key={title}><div className="service-card__top"><span className="icon-box"><Icon size={25} strokeWidth={1.6} /></span><span className="service-card__category">CONSULTORÍA</span></div><h3>{title}</h3><p>{description}</p>
        <button className="text-button" aria-expanded={isOpen} aria-controls={`service-${index}`} onClick={() => setExpanded(current => isOpen ? current.filter(value => value !== title) : [...current, title])}> {isOpen ? 'Ocultar servicios' : 'Conoce el área'}{isOpen ? <Minus size={18} /> : <Plus size={18} />}</button>
        <ul id={`service-${index}`} className="service-details" hidden={!isOpen}>{items.map(item => <li key={item}>{item}</li>)}</ul>
      </article>;
    })}<aside className="service-invitation"><Spark /><h3>¿Por dónde empezar?</h3><p>Cuéntanos qué quieres lograr. Conversemos sobre el siguiente paso.</p><a href="#contacto">Conversemos</a></aside></div>
  </div></section>;
}

function Spark() { return <span className="invitation-spark" aria-hidden="true">✳</span>; }
