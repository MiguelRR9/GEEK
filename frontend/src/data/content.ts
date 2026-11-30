import { BarChart3, BriefcaseBusiness, Cpu, Layers3, MessageSquareText } from 'lucide-react';
import catalog from './catalog.json';

// Fuente: fotografías del tríptico adjuntas y teléfono contrastado con geek.bo.
// No se publica la dirección hasta confirmar su transcripción y vigencia.
export const company = {
  phone: '+591 67540115',
  whatsapp: 'https://wa.me/59167540115',
  email: 'info@geek.bo',
  website: 'https://geek.bo/?region=bo',
  facebook: 'https://www.facebook.com/GeekUser',
  instagram: 'https://www.instagram.com/soy.geek.bo/',
};

export const navigation = [
  { label: 'Servicios', id: 'servicios' },
  { label: 'Canal Digital', id: 'canal-digital' },
  { label: 'Coaching', id: 'coaching' },
  { label: 'Nosotros', id: 'nosotros' },
  { label: 'Reseñas', id: 'resenas' },
  { label: 'Agendar', id: 'agenda' },
];

const brochureServices = [
  { title: 'Redes Sociales', icon: MessageSquareText, description: 'Una presencia digital que expresa la esencia de tu negocio.', items: ['Creación de ecosistema digital', 'Branding', 'Diseño gráfico y audiovisual', 'Difusión y promoción'] },
  { title: 'Gestión Comercial', icon: BarChart3, description: 'Información y estrategia para orientar tus decisiones comerciales.', items: ['Investigación de mercado', 'Análisis de competencia', 'Ventas y compras', 'Análisis de datos y dashboards'] },
  { title: 'Gestión de Procesos', icon: Layers3, description: 'Conectamos la forma de trabajar con lo que quieres alcanzar.', items: ['Diagnósticos operativos', 'Diseño de soluciones', 'Implementación y puesta en marcha'] },
  { title: 'Gestión Administrativa', icon: BriefcaseBusiness, description: 'Organización y claridad para la gestión de tu empresa.', items: ['Gestión de inventarios', 'Determinación de costos y precios de venta', 'Elaboración de flujogramas'] },
  { title: 'Tecnología', icon: Cpu, description: 'Herramientas digitales al servicio de tu transformación.', items: ['Desarrollo de aplicaciones y sitios web', 'Gestión de centros de datos', 'Transformación digital'] },
];

export const services = brochureServices.map((service, index) => ({
  ...service,
  id: catalog[index].id,
  description: catalog[index].descripcion_corta,
  longDescription: catalog[index].descripcion_larga,
  catalogItems: catalog[index].servicios_ofrecidos,
  image: `/assets/geek/${catalog[index].ruta_imagen.split('/').pop()}`,
  benefit: [
    'Comunicar mejor, atraer clientes y mantener una presencia digital constante.',
    'Mejorar seguimiento, conversión, fidelización y control comercial.',
    'Trabajar con más orden, claridad y eficiencia.',
    'Facilitar la toma de decisiones con reportes claros y controles internos.',
    'Ayudar a tu negocio a trabajar mejor mediante soluciones digitales útiles.',
  ][index],
  homeDescription: [
    'Diseñamos presencia digital, contenido y campañas para que tu negocio comunique mejor y genere más oportunidades.',
    'Ordenamos tu proceso de ventas, seguimiento de clientes y oportunidades para convertir mejor cada contacto.',
    'Mapeamos, simplificamos y mejoramos la forma en que tu equipo trabaja para reducir errores y cuellos de botella.',
    'Creamos orden administrativo, registros, reportes e inventarios para que tomes decisiones con información confiable.',
    'Implementamos herramientas digitales, automatizaciones, formularios y soluciones web que conectan tu operación con tus objetivos.',
  ][index],
  catalogSummary: [
    'Estrategia y gestión de contenido para tus plataformas digitales.',
    'Optimización de procesos de venta y relación con el cliente.',
    'Definición y mejora de flujos de trabajo internos para eficiencia.',
    'Asesoramiento en organización, finanzas y recursos humanos.',
    'Implementación de soluciones digitales y desarrollo web/apps.',
  ][index],
}));

export const coaching = [
  { title: 'Coaching Ejecutivo', subtitle: 'Liderar con claridad.', items: ['Liderazgo y equipos de alto rendimiento', 'Desarrollo de habilidades directivas', 'Comunicación asertiva y efectiva', 'Inteligencia emocional aplicada al trabajo'] },
  { title: 'Coaching de Negocios', subtitle: 'Dar dirección a tus ideas.', items: ['Definición de estrategias y objetivos', 'Innovación y productividad', 'Optimización de procesos empresariales', 'Habilidades comerciales y de negociación'] },
  { title: 'Coaching de Vida', subtitle: 'Crecer también es personal.', items: ['Equilibrio personal y profesional', 'Superación de bloqueos y gestión emocional', 'Definición de metas personales', 'Motivación y acompañamiento'] },
];
