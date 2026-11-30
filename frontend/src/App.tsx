import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { DigitalChannel } from './sections/DigitalChannel';
import { Coaching } from './sections/Coaching';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Reviews } from './sections/Reviews';
import { Booking } from './sections/Booking';
import { Quotation } from './sections/Quotation';
import { QuoteProvider } from './features/quotes/QuoteContext';

export function App() {
  return <QuoteProvider><a className="skip-link" href="#contenido">Saltar al contenido</a><div id="inicio" /><Header /><main id="contenido"><Hero /><Services /><About /><DigitalChannel /><Coaching /><Reviews /><Booking /><Quotation /><Contact /></main><Footer /></QuoteProvider>;
}
