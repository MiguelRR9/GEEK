export type ContactChannel = 'whatsapp' | 'email';

export function ChannelChoice({ name, value, onChange }: { name: string; value: ContactChannel; onChange: (value: ContactChannel) => void }) {
  return <fieldset className="channel-choice"><legend>Canal de contacto preferido</legend><label><input type="radio" name={name} value="whatsapp" checked={value === 'whatsapp'} onChange={() => onChange('whatsapp')} />WhatsApp</label><label><input type="radio" name={name} value="email" checked={value === 'email'} onChange={() => onChange('email')} />Correo electrónico</label></fieldset>;
}
