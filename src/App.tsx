import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { DigitalChannel } from './sections/DigitalChannel';
import { Coaching } from './sections/Coaching';
import { About } from './sections/About';
import { Contact } from './sections/Contact';

export function App() {
  return <><a className="skip-link" href="#contenido">Saltar al contenido</a><div id="inicio" /><Header /><main id="contenido"><Hero /><Services /><DigitalChannel /><Coaching /><About /><Contact /></main><Footer /></>;
}
