import { BarChart3, BriefcaseBusiness, Cpu, Layers3, MessageSquareText } from 'lucide-react';

// Fuente: fotografías del tríptico adjuntas y teléfono contrastado con geek.bo.
// No se publica la dirección hasta confirmar su transcripción y vigencia.
export const company = {
  phone: '+591 67540115',
  whatsapp: 'https://wa.me/59167540115',
  email: 'info@geek.bo',
  website: 'https://geek.bo/?region=bo',
};

export const navigation = [
  { label: 'Servicios', id: 'servicios' },
  { label: 'Canal Digital', id: 'canal-digital' },
  { label: 'Coaching', id: 'coaching' },
  { label: 'Nosotros', id: 'nosotros' },
];

export const services = [
  { title: 'Redes Sociales', icon: MessageSquareText, description: 'Una presencia digital que expresa la esencia de tu negocio.', items: ['Creación de ecosistema digital', 'Branding', 'Diseño gráfico y audiovisual', 'Difusión y promoción'] },
  { title: 'Gestión Comercial', icon: BarChart3, description: 'Información y estrategia para orientar tus decisiones comerciales.', items: ['Investigación de mercado', 'Análisis de competencia', 'Ventas y compras', 'Análisis de datos y dashboards'] },
  { title: 'Gestión de Procesos', icon: Layers3, description: 'Conectamos la forma de trabajar con lo que quieres alcanzar.', items: ['Diagnósticos operativos', 'Diseño de soluciones', 'Implementación y puesta en marcha'] },
  { title: 'Gestión Administrativa', icon: BriefcaseBusiness, description: 'Organización y claridad para la gestión de tu empresa.', items: ['Gestión de inventarios', 'Determinación de costos y precios de venta', 'Elaboración de flujogramas'] },
  { title: 'Tecnología', icon: Cpu, description: 'Herramientas digitales al servicio de tu transformación.', items: ['Desarrollo de aplicaciones y sitios web', 'Gestión de centros de datos', 'Transformación digital'] },
];

export const coaching = [
  { title: 'Coaching Ejecutivo', subtitle: 'Liderar con claridad.', items: ['Liderazgo y equipos de alto rendimiento', 'Desarrollo de habilidades directivas', 'Comunicación asertiva y efectiva', 'Inteligencia emocional aplicada al trabajo'] },
  { title: 'Coaching de Negocios', subtitle: 'Dar dirección a tus ideas.', items: ['Definición de estrategias y objetivos', 'Innovación y productividad', 'Optimización de procesos empresariales', 'Habilidades comerciales y de negociación'] },
  { title: 'Coaching de Vida', subtitle: 'Crecer también es personal.', items: ['Equilibrio personal y profesional', 'Superación de bloqueos y gestión emocional', 'Definición de metas personales', 'Motivación y acompañamiento'] },
];
