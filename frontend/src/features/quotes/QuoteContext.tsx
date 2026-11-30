import { createContext, useContext, useState, type ReactNode } from 'react';

interface QuoteState {
  selected: string[];
  toggle: (id: string) => void;
  clear: () => void;
}

const QuoteContext = createContext<QuoteState | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (id: string) => setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  return <QuoteContext.Provider value={{ selected, toggle, clear: () => setSelected([]) }}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error('useQuote necesita QuoteProvider');
  return context;
}
