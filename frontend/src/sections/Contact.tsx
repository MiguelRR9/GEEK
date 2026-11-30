import { Mail, MessageCircle, Phone } from 'lucide-react';
import { company, services } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  return <section id="contacto" className="section contact"><div className="container contact__layout"><div><SectionHeading eyebrow="HABLEMOS" title="Tu próximo paso comienza con una conversación.">Cuéntanos sobre tu negocio, tus ideas o ese desafío que tienes en mente.</SectionHeading>
    <div className="contact-links"><a href={company.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /><span>Conversemos por WhatsApp<strong>{company.phone}</strong></span></a><a href={`mailto:${company.email}`}><Mail /><span>Escríbenos<strong>{company.email}</strong></span></a><a href="tel:+59167540115"><Phone /><span>También puedes llamarnos<strong>{company.phone}</strong></span></a></div>
    <p className="contact__footnote">Primera asesoría gratuita, según la presentación empresarial de GEEK. Consulta su disponibilidad directamente con el equipo.</p>
    <div className="contact-social"><a href={company.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={company.instagram} target="_blank" rel="noreferrer">Instagram</a></div>
    </div><div className="contact-form"><h3>Cuéntanos qué tienes en mente</h3><p id="form-notice" className="form-notice">Vista previa del formulario. Todavía no envía ni guarda información. Para contactarnos, utiliza WhatsApp o correo.</p>
    <form aria-describedby="form-notice" onSubmit={event => event.preventDefault()}>
      <label htmlFor="name">Tu nombre<input id="name" name="name" autoComplete="name" placeholder="¿Cómo te llamas?" /></label>
      <label htmlFor="email">Correo electrónico<input id="email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" /></label>
      <label htmlFor="service">¿En qué podemos acompañarte?<select id="service" name="service" defaultValue=""><option value="" disabled>Selecciona un área</option>{services.map(item => <option key={item.title}>{item.title}</option>)}<option>Canal Digital</option><option>Coaching</option><option>Quiero orientación</option></select></label>
      <label htmlFor="message">Tu idea o proyecto<textarea id="message" name="message" rows={4} placeholder="Nos gustaría conocerlo…" /></label>
      <button className="button" type="submit" disabled>Envío disponible en una próxima etapa</button>
    </form></div></div></section>;
}
