import { Info } from 'lucide-react';

export function DemoNotice({ children, id }: { children: string; id?: string }) {
  return <p className="demo-notice" id={id}><Info size={18} aria-hidden="true" /><span>{children}</span></p>;
}
