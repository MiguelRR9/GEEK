import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ReviewForm } from '../features/reviews/ReviewForm';
import reviews from '../data/reviews.json';

export function Reviews() {
  const [expanded, setExpanded] = useState<string[]>([]);
  return <section id="resenas" className="section reviews"><div className="container"><div className="section-intro"><SectionHeading eyebrow="EXPERIENCIAS COMPARTIDAS" title="Las personas detrás de cada proyecto.">Testimonios conservados de la página oficial de GEEK.</SectionHeading><a className="button button--outline" href="#compartir-experiencia">Déjanos tus comentarios</a></div>
    <p className="validation-note">Material de presentación: nombres, testimonios, imágenes y autorizaciones pendientes de validación empresarial antes de producción.</p>
    <div className="reviews-grid">{reviews.map((review, index) => {
      const open = expanded.includes(review.name);
      return <article className="review-card" key={review.name}><div className="review-card__identity"><img src={`/assets/geek/${review.photo}`} alt={`Imagen publicada junto al testimonio de ${review.name}`} width="52" height="52" loading="lazy" /><div><h3>{review.name}</h3><p>{review.role}</p></div></div><p className="review-stars" aria-label="5 de 5 estrellas">★★★★★</p><blockquote id={`review-original-${index}`} className={open ? '' : 'review-clamped'}>{review.text}</blockquote><button className="text-link" type="button" aria-expanded={open} aria-controls={`review-original-${index}`} onClick={() => setExpanded(current => open ? current.filter(name => name !== review.name) : [...current, review.name])}>{open ? 'Mostrar menos' : 'Mostrar testimonio completo'}</button></article>;
    })}</div><div className="reviews-source"><a className="text-link" href="https://geek.bo/resenas.html" target="_blank" rel="noreferrer">Ver el archivo de reseñas del sitio actual</a><p>El archivo público requiere su servicio original. No está integrado en esta demostración.</p></div><ReviewForm /></div></section>;
}
