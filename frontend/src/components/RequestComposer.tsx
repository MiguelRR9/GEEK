import { useEffect, useState, type ReactNode, type FormEvent } from 'react';
import { ChannelChoice, type ContactChannel } from './ChannelChoice';
import { DemoNotice } from './DemoNotice';
import { company } from '../data/content';

interface RequestComposerProps {
  id: string;
  subject: string;
  summary: string;
  ready?: boolean;
  children?: ReactNode;
}

// Prepara un enlace manual. No hace peticiones HTTP ni almacena datos personales.
export function RequestComposer({ id, subject, summary, ready = true, children }: RequestComposerProps) {
  const [channel, setChannel] = useState<ContactChannel>('whatsapp');
  const [draft, setDraft] = useState<{ url: string; text: string } | null>(null);
  useEffect(() => { setDraft(null); }, [summary, ready, channel]);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    const values = new FormData(event.currentTarget);
    const text = `${subject}\n${summary}\nNombre: ${values.get('name')}\nEmpresa: ${values.get('company') || 'No indicada'}\nContacto: ${channel === 'whatsapp' ? values.get('phone') : values.get('email')}\n${values.get('time') ? `Hora preferida: ${values.get('time')} (Bolivia, GMT-4)\n` : ''}Comentario: ${values.get('message') || 'Sin comentario'}`;
    const url = channel === 'whatsapp'
      ? `${company.whatsapp}?text=${encodeURIComponent(text)}`
      : `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    setDraft({ text, url });
  }
  return <><DemoNotice id={`${id}-notice`}>Demostración sin backend. Puedes preparar un mensaje y enviarlo tú desde WhatsApp o tu aplicación de correo. No se guarda ninguna solicitud ni se confirma una reserva.</DemoNotice>
    <form className="business-form" aria-describedby={`${id}-notice`} onSubmit={prepare} onChange={() => setDraft(null)}>
      <div className="form-row"><label htmlFor={`${id}-name`}>Nombre completo *<input id={`${id}-name`} name="name" autoComplete="name" required maxLength={120} /></label><label htmlFor={`${id}-company`}>Empresa<input id={`${id}-company`} name="company" autoComplete="organization" maxLength={160} /></label></div>
      <ChannelChoice name={`${id}-channel`} value={channel} onChange={setChannel} />
      <div className="form-row"><label htmlFor={`${id}-phone`}>WhatsApp o teléfono{channel === 'whatsapp' ? ' *' : ''}<input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="+591…" required={channel === 'whatsapp'} maxLength={30} /></label><label htmlFor={`${id}-email`}>Correo electrónico{channel === 'email' ? ' *' : ''}<input id={`${id}-email`} name="email" type="email" autoComplete="email" required={channel === 'email'} maxLength={180} /></label></div>
      {children}
      <label htmlFor={`${id}-message`}>Comentario breve<textarea id={`${id}-message`} name="message" rows={3} maxLength={1000} placeholder="Cuéntanos un poco más…" /></label>
      <label className="checkbox-label"><input type="checkbox" name="consent" required /><span>Autorizo a GEEK a utilizar los datos que envíe para gestionar esta consulta y contactarme sobre los servicios consultados.</span></label>
      <button className="button" type="submit" disabled={!ready}>Preparar mensaje</button>
      {!ready && <p className="field-help">Completa la selección indicada para preparar tu mensaje.</p>}
    </form>
    {draft && <div className="message-preview" role="status"><h4>Tu mensaje está listo para revisar</h4><p>No se ha enviado. Revisa el texto y continúa en tu aplicación para enviarlo manualmente.</p><pre>{draft.text}</pre><a className="button" href={draft.url} target="_blank" rel="noreferrer">{channel === 'whatsapp' ? 'Abrir WhatsApp con el mensaje' : 'Abrir aplicación de correo'}</a></div>}
  </>;
}
