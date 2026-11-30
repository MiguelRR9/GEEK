import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function boliviaToday() {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'America/La_Paz', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const get = (type: string) => parts.find(part => part.type === type)!.value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export function BookingCalendar({ selected, onSelect }: { selected: string; onSelect: (date: string) => void }) {
  const [today] = useState(boliviaToday);
  const [month, setMonth] = useState(() => new Date(`${today.slice(0, 7)}-01T12:00:00Z`));
  const year = month.getUTCFullYear();
  const monthIndex = month.getUTCMonth();
  const firstDay = (month.getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const label = new Intl.DateTimeFormat('es-BO', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(month);
  const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
  const changeMonth = (step: number) => setMonth(new Date(Date.UTC(year, monthIndex + step, 1, 12)));
  return <div className="calendar"><div className="calendar__heading"><button type="button" onClick={() => changeMonth(-1)} disabled={monthKey <= today.slice(0, 7)} aria-label="Mes anterior"><ChevronLeft size={20} /></button><h3 aria-live="polite">{label}</h3><button type="button" onClick={() => changeMonth(1)} aria-label="Mes siguiente"><ChevronRight size={20} /></button></div><div className="calendar__week" aria-hidden="true">{['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => <span key={day}>{day}</span>)}</div><div className="calendar__days" role="group" aria-label={`Fechas de ${label}`}>
    {Array.from({ length: firstDay }, (_, index) => <span key={`blank-${index}`} />)}
    {Array.from({ length: count }, (_, index) => {
      const date = `${monthKey}-${String(index + 1).padStart(2, '0')}`;
      return <button type="button" key={date} disabled={date < today} aria-pressed={selected === date} aria-label={`Elegir ${date}`} className={selected === date ? 'is-selected' : ''} onClick={() => onSelect(date)}>{index + 1}</button>;
    })}
  </div><p className="calendar__zone">Zona horaria: Bolivia (GMT-4)</p><p className="field-help">Las fechas permiten expresar una preferencia. No representan disponibilidad del equipo.</p></div>;
}
