import { useState, type FormEvent } from 'react';
import { ChannelChoice, type ContactChannel } from '../../components/ChannelChoice';
import { DemoNotice } from '../../components/DemoNotice';

export function ReviewForm() {
  const [channel, setChannel] = useState<ContactChannel>('whatsapp');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<{ name: string; role: string; text: string; rating: number } | null>(null);
  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const photo = data.get('photo') as File;
    if (photo?.size && (!['image/jpeg', 'image/png', 'image/webp'].includes(photo.type) || photo.size > 5 * 1024 * 1024)) {
      setError('Selecciona una foto JPG, PNG o WEBP de hasta 5 MB.'); return;
    }
    setError('');
    setDraft({ name: String(data.get('name')), role: String(data.get('role')), text, rating });
  }
  return <div id="compartir-experiencia" className="review-form-panel"><div><p className="eyebrow">TU EXPERIENCIA CUENTA</p><h3>Comparte tu experiencia con GEEK</h3><p>Tu opinión ayuda a otras personas a conocernos mejor.</p><DemoNotice id="review-notice">Formulario de demostración. El borrador se muestra solo en esta página; no se envía ni publica. Verificación por WhatsApp o código de correo pendiente de integración.</DemoNotice></div>
    <form className="business-form" aria-describedby="review-notice" onSubmit={preview} onChange={() => { setDraft(null); setError(''); }}>
      <div className="form-row"><label htmlFor="review-name">Nombre *<input id="review-name" name="name" autoComplete="name" required maxLength={120} /></label><label htmlFor="review-role">Rol en la empresa / negocio *<input id="review-role" name="role" required maxLength={120} /></label></div>
      <label htmlFor="review-photo">Foto de perfil *<input id="review-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required /><small>JPG, PNG o WEBP. Hasta 5 MB. No se sube al servidor.</small></label>
      <fieldset className="rating-input"><legend>Puntuación *</legend>{[1, 2, 3, 4, 5].map(value => <label key={value} className={rating >= value ? 'rating-active' : ''}><input type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} required aria-label={`${value} ${value === 1 ? 'estrella' : 'estrellas'}`} /><span aria-hidden="true">★</span></label>)}</fieldset>
      <label htmlFor="review-text">Tu reseña *<textarea id="review-text" name="text" minLength={15} maxLength={500} required rows={4} value={text} onChange={event => setText(event.target.value)} /><small>{text.length} / 500 caracteres</small></label>
      <ChannelChoice name="review-channel" value={channel} onChange={setChannel} />
      <label htmlFor="review-contact">{channel === 'whatsapp' ? 'WhatsApp o teléfono *' : 'Correo electrónico *'}<input key={channel} id="review-contact" name="contact" type={channel === 'email' ? 'email' : 'tel'} required maxLength={180} /></label>
      <label className="checkbox-label"><input type="checkbox" name="consent" required /><span>Autorizo a GEEK a publicar esta reseña y mi foto de perfil en geek.bo cuando se habilite la publicación y complete la verificación.</span></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="button">Revisar borrador</button>
      {draft && <div className="message-preview" role="status"><strong>Borrador local · Sin publicar</strong><p>{draft.name} · {draft.role}</p><p>{draft.rating} de 5 estrellas</p><p>{draft.text}</p></div>}
    </form></div>;
}
