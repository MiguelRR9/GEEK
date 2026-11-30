import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { BookingCalendar } from '../features/booking/BookingCalendar';
import { SectionHeading } from '../components/SectionHeading';
import { RequestComposer } from '../components/RequestComposer';
import { services } from '../data/content';

export function Booking() {
  const [date, setDate] = useState('');
  const [service, setService] = useState('');
  return <section id="agenda" className="section booking"><div className="container"><div className="section-intro"><SectionHeading eyebrow="AGENDA TU CONSULTA GRATUITA" title="Hagamos espacio para tu próximo paso.">Conoce al equipo y conversemos sobre lo que tu negocio necesita.</SectionHeading><CalendarDays size={52} strokeWidth={1} className="booking-icon" /></div><div className="booking-layout"><div><BookingCalendar selected={date} onSelect={setDate} /><div className="booking-summary" aria-live="polite"><span>Tu fecha preferida</span><strong>{date ? new Intl.DateTimeFormat('es-BO', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`)) : 'Selecciona un día para comenzar'}</strong>{date && <button className="text-link" type="button" onClick={() => setDate('')}>Cambiar selección</button>}</div></div>
    <div className="form-panel"><h3>Solicita una conversación con GEEK</h3><p className="panel-description">La consulta debe coordinarse y confirmarse con un asesor. La disponibilidad real, las verificaciones y las reservas requieren integración.</p><RequestComposer id="booking" subject="Consulta gratuita — GEEK" summary={`Fecha preferida: ${date}. Servicio o motivo: ${service}`} ready={Boolean(date && service)}>
      <div className="form-row"><label htmlFor="booking-service">Servicio o motivo de interés *<select id="booking-service" name="service" required value={service} onChange={event => setService(event.target.value)}><option value="">Selecciona un servicio</option>{services.map(item => <option key={item.id}>{item.title}</option>)}<option>Coaching Ejecutivo</option><option>Coaching de Negocios</option><option>Coaching de Vida</option><option>Canal Digital</option><option>Orientación general</option></select></label><label htmlFor="booking-time">Hora preferida *<input id="booking-time" type="time" name="time" required /><small>Preferencia en hora de Bolivia; sujeta a confirmación.</small></label></div>
    </RequestComposer></div></div></div></section>;
}
