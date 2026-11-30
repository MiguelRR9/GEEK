import { ClipboardList, X } from 'lucide-react';
import { useQuote } from '../features/quotes/QuoteContext';
import { services } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { RequestComposer } from '../components/RequestComposer';

export function Quotation() {
  const { selected, toggle, clear } = useQuote();
  const chosen = services.filter(service => selected.includes(service.id));
  return <section id="cotizacion" className="section quotation"><div className="container"><SectionHeading eyebrow="UNA PROPUESTA A TU MEDIDA" title="Conectemos las piezas de tu proyecto.">Selecciona las áreas donde necesitas apoyo y prepara tu consulta para GEEK.</SectionHeading><div className="quotation-layout"><div className="quote-list"><div className="quote-list__heading"><ClipboardList /><h3>Mi lista de cotización</h3><span>{chosen.length}</span></div>
    {chosen.length ? <><ul>{chosen.map(service => <li key={service.id}><img src={service.image} alt="" width="64" height="48" /><span>{service.title}</span><button type="button" aria-label={`Quitar ${service.title}`} onClick={() => toggle(service.id)}><X size={18} /></button></li>)}</ul><button className="text-button" type="button" onClick={clear}>Vaciar lista</button></> : <div className="quote-empty"><ClipboardList size={40} strokeWidth={1} /><p>Tu lista de cotización está vacía.</p><a className="text-link" href="#servicios">Explorar los servicios</a></div>}
    <fieldset className="quote-picker"><legend>Añade o ajusta tus áreas de interés</legend>{services.map(service => <label key={service.id}><input type="checkbox" checked={selected.includes(service.id)} onChange={() => toggle(service.id)} />{service.title}</label>)}</fieldset><p className="field-help">La selección existe solo en esta página. No representa una compra ni un precio acordado.</p></div>
    <div className="form-panel"><h3>Tus datos de contacto</h3><RequestComposer id="quote" subject="Solicitud de cotización — GEEK" summary={`Servicios de interés: ${chosen.map(service => service.title).join(', ')}`} ready={chosen.length > 0} /></div></div></div></section>;
}
