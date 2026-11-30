import { useEffect, useRef, useState } from 'react';
import { Menu, X, ClipboardList } from 'lucide-react';
import { Brand } from './Brand';
import { navigation } from '../data/content';
import { useQuote } from '../features/quotes/QuoteContext';

export function Header() {
  const [open, setOpen] = useState(false);
  const { selected } = useQuote();
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className="header"><div className="container header__inner">
    <Brand />
    <button className="menu-toggle" ref={toggle} type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="main-navigation" className={`navigation ${open ? 'navigation--open' : ''}`} aria-label="Navegación principal">
      {navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}</a>)}
      <a href="#cotizacion" className="quote-access" aria-label={`Cotización: ${selected.length} servicios`} onClick={() => setOpen(false)}><ClipboardList size={18} /><span>Cotizar</span><span className="quote-count">{selected.length}</span></a>
      <a className="button button--small" href="#contacto" onClick={() => setOpen(false)}>Conversemos</a>
    </nav>
  </div></header>;
}
