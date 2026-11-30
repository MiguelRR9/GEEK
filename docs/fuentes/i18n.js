(function () {
    const STORAGE_KEY = 'geek_region';
    const DEFAULT_REGION = 'bo';

    const regions = {
        bo: {
            id: 'bo',
            language: 'es',
            label: 'Bolivia',
            countryLabel: 'Bolivia',
            flag: 'images/bol.png',
            fallbackFlag: '🇧🇴',
            locale: 'es_BO',
            hreflang: 'es-BO',
            phonePrefix: '+591',
            phoneCountryCode: '591',
            phoneExample: '+591 7XXXXXXX',
            phoneNationalLengths: [8]
        },
        es: {
            id: 'es',
            language: 'es',
            label: 'España',
            countryLabel: 'España',
            flag: 'images/spain.png',
            fallbackFlag: '🇪🇸',
            locale: 'es_ES',
            hreflang: 'es-ES',
            phonePrefix: '+34',
            phoneCountryCode: '34',
            phoneExample: '+34 6XX XXX XXX',
            phoneNationalLengths: [9]
        },
        us: {
            id: 'us',
            language: 'en',
            label: 'United States',
            countryLabel: 'United States',
            flag: 'images/usa.png',
            fallbackFlag: '🇺🇸',
            locale: 'en_US',
            hreflang: 'en-US',
            phonePrefix: '+1',
            phoneCountryCode: '1',
            phoneExample: '+1 (XXX) XXX-XXXX',
            phoneNationalLengths: [10]
        },
        cn: {
            id: 'cn',
            language: 'zh',
            label: '中国',
            countryLabel: 'China',
            flag: 'images/china.png',
            fallbackFlag: '🇨🇳',
            locale: 'zh_CN',
            hreflang: 'zh-CN',
            phonePrefix: '+86',
            phoneCountryCode: '86',
            phoneExample: '+86 1XX XXXX XXXX',
            phoneNationalLengths: [11]
        }
    };

    const translations = {
        es: {
            'meta.title': 'Geek | Consultoría Digital, Desarrollo Web y Coaching',
            'meta.description': 'Geek es una consultoría digital que ofrece estrategia, desarrollo web, branding, gestión administrativa y coaching de negocios para ayudar a empresas y profesionales a crecer.',
            'meta.ogTitle': 'Geek | Consultoría Digital, Coaching y Desarrollo Web',
            'meta.ogDescription': 'Geek: consultoría digital y coaching de negocios. Estrategia, desarrollo web, branding y gestión administrativa para avanzar contigo hacia el éxito.',
            'schema.description': 'Consultoría multidisciplinaria que integra estrategia comercial, gestión administrativa y transformación digital.',

            'region.modalTitle': 'Selecciona tu región',
            'region.modalSubtitle': 'Usaremos tu selección para mostrar el idioma, la bandera y la experiencia adecuada.',
            'region.change': 'Cambiar región',
            'region.current': 'Región actual',
            'region.helper': 'Podrás cambiarla después desde la bandera en la esquina superior derecha.',
            'region.boDesc': 'Español para Bolivia',
            'region.esDesc': 'Español para España',
            'region.usDesc': 'English for the United States',
            'region.cnDesc': '中文简体',

            'nav.home': 'Inicio',
            'nav.about': '¿Quiénes Somos?',
            'nav.services': 'Servicios',
            'nav.reviews': 'Reseñas',
            'nav.contact': 'Contáctanos',

            'hero.kicker': 'Consultoría multidisciplinaria para crecer',
            'hero.title': 'Avanzamos contigo hacia el futuro <span class="text-primary">DIGITAL</span>',
            'hero.typewriter.prefix': 'Crecemos con estrategia, gestión y ',
            'hero.typewriter.highlight': 'TECNOLOGÍA',
            'hero.description': 'En Geek Consultoría Digital, somos líderes en Bolivia. Ofrecemos coaching de negocios y desarrollo web para convertir tu visión en una realidad rentable. Lideramos la innovación con planes y resultados medibles.',
            'hero.cta': 'Ver soluciones',
            'hero.ctaSecondary': 'Agendar consulta',
            'hero.proof1.number': '3',
            'hero.proof1.label': 'pilares conectados',
            'hero.proof2.number': '+5',
            'hero.proof2.label': 'áreas de apoyo',
            'hero.proof3.number': '1',
            'hero.proof3.label': 'objetivo: crecer',
            'hero.visual.destination': 'Destino',
            'hero.visual.growth': 'Crecimiento del cliente',
            'hero.visual.core': 'Acompaña, conecta y mide',
            'hero.visual.pillar1': 'Estrategia comercial',
            'hero.visual.pillar2': 'Gestión administrativa',
            'hero.visual.pillar3': 'Transformación digital',
            'hero.visual.chip1': 'Diagnóstico',
            'hero.visual.chip2': 'Ventas',
            'hero.visual.chip3': 'Procesos',
            'hero.visual.chip4': 'Contenido',
            'hero.visual.chip5': 'Web',
            'hero.visual.chip6': 'Automatización',
            'hero.visual.chip7': 'Medición',

            'about.title': 'Nuestra Misión: <span class="text-primary">Construir Éxito Digital en Equipo</span>',
            'about.description': 'Somos una consultora multidisciplinaria que acompaña a profesionales y empresas en su crecimiento, integrando estrategia comercial, gestión administrativa y transformación digital con soluciones creativas, prácticas y medibles.',

            'mobileMission.eyebrow': 'UN SOLO EQUIPO',
            'mobileMission.headline': 'Estrategia, gestión y tecnología.<br><span>Conectadas para crecer.</span>',
            'mobileMission.summary': 'Integramos lo que tu negocio necesita en una ruta clara, práctica y medible.',
            'mobileMission.float1': 'Estrategia',
            'mobileMission.float2': 'Gestión',
            'mobileMission.float3': 'Tecnología',
            'mobileMission.float4': 'Medición',
            'mobileMission.core': 'Acompaña, conecta y mide',
            'mobileMission.tab1': 'Estrategia',
            'mobileMission.tab2': 'Gestión',
            'mobileMission.tab3': 'Tecnología',
            'mobileMission.strategy.kicker': 'CRECIMIENTO COMERCIAL',
            'mobileMission.strategy.title': 'Convertimos objetivos en un camino claro.',
            'mobileMission.strategy.copy': 'Definimos cómo atraer, convertir y fidelizar clientes con acciones que puedas medir.',
            'mobileMission.management.kicker': 'ORDEN Y CONTROL',
            'mobileMission.management.title': 'Hacemos que tu operación sea más simple.',
            'mobileMission.management.copy': 'Organizamos información y procesos para que tomes mejores decisiones con menos fricción.',
            'mobileMission.technology.kicker': 'TRANSFORMACIÓN DIGITAL',
            'mobileMission.technology.title': 'La tecnología trabaja para tu negocio.',
            'mobileMission.technology.copy': 'Conectamos herramientas, web y automatización para reducir trabajo manual y avanzar más rápido.',
            'mobileMission.ctaPrimary': 'Explorar servicios',
            'mobileMission.ctaSecondary': 'Agendar consulta',
            'mission.panel.eyebrow': 'Destino',
            'mission.panel.title': 'Crecimiento del cliente',
            'mission.panel.subtitle': 'Impulsamos cada etapa de tu negocio para que crezcas con claridad, eficiencia y resultados medibles.',
            'mission.panel.coreBrand': 'GEEK',
            'mission.panel.coreText': 'Acompaña, conecta y mide',
            'mission.card1.title': 'Estrategia comercial',
            'mission.card1.desc': 'Definimos el camino para atraer, convertir y fidelizar a tus clientes.',
            'mission.card2.title': 'Gestión administrativa',
            'mission.card2.desc': 'Optimizamos procesos, organizamos tu información y te ayudamos a tomar mejores decisiones.',
            'mission.card3.title': 'Transformación digital',
            'mission.card3.desc': 'Llevamos tu empresa al siguiente nivel con tecnología, innovación y herramientas útiles.',
            'about.card1.title': 'Visión Estratégica',
            'about.card1.desc': 'Convertimos tu visión en un plan digital hecho a medida, alineado con tus objetivos de negocio.',
            'about.card2.title': 'Trabajo en Equipo',
            'about.card2.desc': 'Creemos que el éxito digital se construye en conjunto, acompañándote en cada etapa del proceso.',
            'about.card3.title': 'Resultados Medibles',
            'about.card3.desc': 'Nos enfocamos en acciones prácticas que generan impacto real: más eficiencia, más clientes y más crecimiento.',

            'services.title': 'Servicios Hechos a la Medida <span class="text-primary">de Tu Éxito</span>',
            'services.subtitle': 'Te ofrecemos soluciones digitales completas para que tu negocio se adapte y crezca en la era digital.',
            'servicesStory.eyebrow': 'Servicios esenciales',
            'servicesStory.title': 'De una necesidad puntual a una solución que impulsa tu negocio.',
            'servicesStory.description': 'Recorre los cinco servicios esenciales de Geek y descubre cómo marketing, gestión y tecnología se conectan para construir una solución a tu medida.',
            'servicesStory.current': 'Servicio actual',
            'servicesStory.categoryMarketing': 'Marketing digital',
            'servicesStory.categoryGrowth': 'Crecimiento comercial',
            'servicesStory.categoryOperations': 'Operaciones',
            'servicesStory.categoryControl': 'Control interno',
            'servicesStory.categoryTechnology': 'Tecnología aplicada',
            'servicesStory.hint': 'Desplázate para explorar',
            'servicesStory.service1.title': 'Redes Sociales',
            'servicesStory.service1.desc': 'Diseñamos presencia digital, contenido y campañas para que tu negocio comunique mejor, gane visibilidad y genere oportunidades.',
            'servicesStory.service1.detail': 'Planificamos contenidos, definimos una línea visual y medimos resultados para construir una comunidad que confíe en tu marca y convierta la atención en oportunidades.',
            'servicesStory.service2.title': 'Gestión Comercial',
            'servicesStory.service2.desc': 'Ordenamos tu proceso de ventas, seguimiento de clientes y oportunidades para convertir mejor cada contacto.',
            'servicesStory.service2.detail': 'Organizamos tu embudo comercial, centralizamos prospectos y damos seguimiento a cada oportunidad para que tu equipo venda con mayor claridad y continuidad.',
            'servicesStory.service3.title': 'Gestión de Procesos',
            'servicesStory.service3.desc': 'Mapeamos flujos de trabajo, detectamos cuellos de botella y definimos una forma más clara y eficiente de operar.',
            'servicesStory.service3.detail': 'Documentamos el proceso actual, detectamos pasos innecesarios y diseñamos mejoras que reducen tiempos, errores y dependencia del trabajo manual.',
            'servicesStory.service4.title': 'Gestión Administrativa',
            'servicesStory.service4.desc': 'Digitalizamos registros, inventarios, documentos y reportes para mejorar el control interno de tu negocio.',
            'servicesStory.service4.detail': 'Conectamos registros, inventarios y reportes en un sistema ordenado para que la información esté disponible, actualizada y lista para decidir.',
            'servicesStory.service5.title': 'Tecnología',
            'servicesStory.service5.desc': 'Creamos herramientas digitales, automatizaciones y sistemas simples que reducen trabajo manual y conectan mejor tus operaciones.',
            'servicesStory.service5.detail': 'Desarrollamos soluciones web, automatizaciones e integraciones adaptadas a tu operación para que la tecnología simplifique el trabajo y acompañe el crecimiento.',
            'servicesStory.backLabel': 'Cómo te ayudamos',
            'servicesStory.flipHint': 'Pasa el cursor para conocer más',
            'servicesStory.stackLabel': 'Carrusel de servicios Geek',
            'servicesStory.moreInfo': 'Más información',
            'services.card1.title': 'Estrategia Digital',
            'services.card1.desc': 'Diseñamos planes personalizados para aumentar tu visibilidad y captar clientes.',
            'services.card2.title': 'Branding y Diseño',
            'services.card2.desc': 'Creamos identidades visuales coherentes y memorables: logotipos, portadas y materiales descargables.',
            'services.card3.title': 'Desarrollo Web',
            'services.card3.desc': 'Sitios rápidos, modernos y optimizados para SEO. Desde landing pages hasta tiendas online.',
            'services.card4.title': 'Producción de Contenido',
            'services.card4.desc': 'Planificación y ejecución de contenido para redes, podcasts y canales digitales.',
            'services.card5.title': 'Gestión Administrativa e Inventarios',
            'services.card5.desc': 'Te ayudamos a digitalizar documentos, reportes financieros y operaciones internas para mejorar el control de tu negocio.',
            'services.card6.title': 'Gestión de Procesos Empresariales',
            'services.card6.desc': 'Analizamos y optimizamos tus flujos de trabajo, identificamos cuellos de botella y proponemos soluciones digitales.',
            'services.card7.title': 'Gestión Comercial',
            'services.card7.desc': 'Diseñamos estrategias para mejorar ventas, organizar bases de clientes y aplicar herramientas de CRM.',
            'services.card8.title': 'Coaching Ejecutivo y de Negocios',
            'services.card8.desc': 'Acompañamos a líderes y empresarios en decisiones estratégicas, desarrollo de habilidades y visión a largo plazo.',
            'services.card9.title': 'Coaching de Equipos',
            'services.card9.desc': 'Fortalecemos la comunicación, la motivación y la sinergia del equipo para alcanzar mejores resultados juntos.',
            'servicesShowcase.eyebrow': 'Soluciones conectadas',
            'servicesShowcase.phase1.kicker': 'Etapa 01',
            'servicesShowcase.phase1.title': 'Presencia digital y marca',
            'servicesShowcase.phase1.desc': 'Primero hacemos que tu negocio se vea profesional, se entienda rápido y pueda captar mejores oportunidades.',
            'servicesShowcase.phase2.kicker': 'Etapa 02',
            'servicesShowcase.phase2.title': 'Contenido y operación interna',
            'servicesShowcase.phase2.desc': 'Después ordenamos la operación, los procesos y la comunicación para que el crecimiento sea sostenible.',
            'servicesShowcase.phase3.kicker': 'Etapa 03',
            'servicesShowcase.phase3.title': 'Ventas, liderazgo y equipos',
            'servicesShowcase.phase3.desc': 'Finalmente fortalecemos la gestión comercial, las decisiones estratégicas y el trabajo en equipo.',
            'servicesShowcase.hint': 'Desplázate para explorar',
            'servicesShowcase.included': 'Servicios clave incluidos:',
            'servicesShowcase.tag.strategy': 'Estrategia',
            'servicesShowcase.tag.brand': 'Marca',
            'servicesShowcase.tag.web': 'Web',
            'servicesShowcase.tag.content': 'Contenido',
            'servicesShowcase.tag.admin': 'Gestión',
            'servicesShowcase.tag.processes': 'Procesos',
            'servicesShowcase.tag.sales': 'Ventas',
            'servicesShowcase.tag.leadership': 'Liderazgo',
            'servicesShowcase.tag.team': 'Equipo',
            'services.card1.feature1': 'Diagnóstico de presencia digital',
            'services.card1.feature2': 'Plan de acción por canales',
            'services.card1.feature3': 'Indicadores y recomendaciones de mejora',
            'services.card2.feature1': 'Identidad visual coherente',
            'services.card2.feature2': 'Diseño de piezas y materiales',
            'services.card2.feature3': 'Lineamientos para comunicar mejor',
            'services.card3.feature1': 'Landing pages y sitios corporativos',
            'services.card3.feature2': 'Optimización para conversión y SEO',
            'services.card3.feature3': 'Integración con formularios y canales digitales',
            'services.card4.feature1': 'Calendario editorial y guiones',
            'services.card4.feature2': 'Piezas para redes y campañas',
            'services.card4.feature3': 'Medición de alcance e interacción',
            'services.card5.feature1': 'Organización documental',
            'services.card5.feature2': 'Apoyo en inventarios y reportes',
            'services.card5.feature3': 'Plantillas de gestión y control',
            'services.card6.feature1': 'Levantamiento de procesos',
            'services.card6.feature2': 'Identificación de cuellos de botella',
            'services.card6.feature3': 'Digitalización de flujos de trabajo',
            'services.card7.feature1': 'Diagnóstico comercial',
            'services.card7.feature2': 'Organización de base de clientes',
            'services.card7.feature3': 'Estrategias de fidelización',
            'services.card8.feature1': 'Claridad estratégica para decisiones',
            'services.card8.feature2': 'Desarrollo de habilidades directivas',
            'services.card8.feature3': 'Acompañamiento para crecimiento sostenible',
            'services.card9.feature1': 'Comunicación y coordinación interna',
            'services.card9.feature2': 'Motivación y compromiso del equipo',
            'services.card9.feature3': 'Dinámicas para mejorar resultados',

            'reviews.title': 'Nuestros Clientes lo <span class="text-primary">Confirman</span>',
            'reviews.subtitle': 'El 98% de nuestros clientes repiten sus proyectos con nosotros. Tu satisfacción es nuestra métrica más importante.',
            'reviews.card1.role': 'Comunicación médica digital',
            'reviews.card1.text': '"Geek transformó la forma en que comunico información médica. Me ayudaron a convertir conceptos complejos en contenido claro y atractivo para redes y a lanzar una serie de videos educativos. El engagement creció, recibí más consultas y ahora mis publicaciones llegan a audiencias que antes no alcanzaba. Profesionalismo, respeto por el contenido técnico y creatividad: una combinación perfecta. Gracias a ellos mi canal ya es una referencia local en salud preventiva."',
            'reviews.card2.role': 'Coaching de vida',
            'reviews.card2.text': '"Gracias al coaching de vida con Geek, logré organizar mis metas personales y profesionales de manera clara. Sus sesiones me ayudaron a tomar decisiones con seguridad, superar bloqueos y ganar confianza en mí misma. Ahora siento que avanzo con propósito y equilibrio en cada aspecto de mi vida."',
            'reviews.card3.role': 'Propietaria de Tienda de Abarrotes',
            'reviews.card3.text': '"Antes de trabajar con Geek mi tienda era una más entre muchas; no sabíamos cómo diferenciarnos ni cómo vender online. El equipo de Geek nos ayudó con branding, fotos de producto y una estrategia sencilla de redes. En tres meses nuestras ventas por pedidos a domicilio aumentaron notablemente y los clientes empezaron a reconocer la marca. Lo que más valoro fue su enfoque práctico: acciones pequeñas y medibles que dieron resultados reales. Recomiendo a Geek para quien quiere crecer sin complicaciones."',

            'contact.title': 'Agenda tu <span class="text-secondary">Consulta Gratuita</span>',
            'contact.subtitle': 'Reserva una sesión estratégica gratuita con nuestro equipo.',
            'contact.cardTitle': 'Agenda una reunión con GEEK',
            'contact.cardDesc': 'Consulta la disponibilidad real del equipo y solicita un horario. Un asesor revisará tus datos antes de confirmar la reunión.',
            'contact.mobileCta': 'Elegir fecha y horario',
            'contact.mobileNote': 'El calendario se abrirá en una nueva ventana.',

            'footer.contact': 'Contacto',
            'footer.phone': 'Teléfono:',
            'footer.follow': 'Síguenos',
            'footer.copyright': '© 2026 Geek. Todos los derechos reservados.',

            'cart.title': '<i class="fas fa-shopping-basket mr-3"></i> Mi Lista de Cotización',
            'cart.selectedServices': 'Servicios Elegidos',
            'cart.empty': 'Tu lista de cotización está vacía.',
            'cart.contactData': 'Tus Datos de Contacto',
            'cart.placeholderName': 'Tu Nombre Completo',
            'cart.placeholderEmail': 'Tu Correo Electrónico',
            'cart.placeholderPhone': 'Tu Número de WhatsApp (+591...)',
            'cart.placeholderMessage': '¿Tienes alguna pregunta específica? (Opcional)',
            'cart.sendButton': '<i class="fab fa-whatsapp mr-2 text-2xl"></i> Enviar Cotización Rápida',
            'cart.added': 'Añadido a Cotización',
            'cart.add': 'Añadir al Carrito',
            'cart.removeItem': 'Eliminar',
            'cart.confirmClear': '¿Estás seguro de que deseas vaciar toda tu lista de cotización?',
            'cart.successMessage': '{name} añadido a la lista.',
            'cart.whatsappIntro': '¡Hola Geek! Estoy solicitando una cotización formal para los siguientes servicios:',
            'cart.whatsappServices': 'Servicios Seleccionados:',
            'cart.whatsappData': 'Mis Datos:',
            'cart.whatsappName': 'Nombre',
            'cart.whatsappPhone': 'Teléfono',
            'cart.whatsappEmail': 'Email',
            'cart.whatsappExtra': 'Mensaje Adicional',

            'common.showMore': 'Mostrar más',
            'common.showLess': 'Mostrar menos',

            'whatsapp.fabMessage': 'Hola, me interesan sus servicios y necesito una consulta.',

            'aria.darkMode': 'Cambiar modo oscuro',
            'aria.colorPicker': 'Seleccionar color',
            'aria.cart': 'Ver carrito de cotización',
            'aria.menu': 'Abrir menú',
            'aria.region': 'Cambiar región',
            'aria.closeRegion': 'Cerrar selector de región',
            'aria.closeCart': 'Cerrar carrito de cotización',
            'aria.fiveStars': 'Calificación de 5 estrellas',
            'aria.whatsapp': 'Iniciar chat por WhatsApp',
            'aria.facebook': 'Síguenos en Facebook',
            'aria.instagram': 'Síguenos en Instagram',

            'alt.logoLight': 'Logo de Geek',
            'alt.logoDark': 'Logo de Geek en modo oscuro',
            'alt.heroImage': 'Equipo Geek trabajando en soluciones digitales',
            'alt.service1': 'Ícono de estrategia digital',
            'alt.service2': 'Ícono de branding y diseño',
            'alt.service3': 'Ícono de desarrollo web',
            'alt.service4': 'Ícono de producción de contenido',
            'alt.service5': 'Ícono de gestión administrativa',
            'alt.service6': 'Ícono de procesos empresariales',
            'alt.service7': 'Ícono de gestión comercial',
            'alt.service8': 'Ícono de coaching ejecutivo',
            'alt.service9': 'Ícono de coaching de equipos',
            'alt.luis': 'Avatar de Dr. Luis Paredes',
            'alt.julia': 'Avatar de Julia Ramirez',
            'alt.maria': 'Avatar de María Gomez'
        },
        en: {
            'meta.title': 'Geek | Digital Consulting, Web Development and Business Coaching',
            'meta.description': 'Geek is a digital consulting firm offering strategy, web development, branding, administrative management and business coaching to help companies and professionals grow.',
            'meta.ogTitle': 'Geek | Digital Consulting, Coaching and Web Development',
            'meta.ogDescription': 'Geek: digital consulting and business coaching. Strategy, web development, branding and administrative management to move toward success with you.',
            'schema.description': 'A multidisciplinary consulting firm integrating commercial strategy, administrative management and digital transformation.',

            'region.modalTitle': 'Select your region',
            'region.modalSubtitle': 'We will use your selection to show the right language, flag and experience.',
            'region.change': 'Change region',
            'region.current': 'Current region',
            'region.helper': 'You can change it later from the flag in the upper-right corner.',
            'region.boDesc': 'Spanish for Bolivia',
            'region.esDesc': 'Spanish for Spain',
            'region.usDesc': 'English for the United States',
            'region.cnDesc': 'Simplified Chinese',

            'nav.home': 'Home',
            'nav.about': 'About Us',
            'nav.services': 'Services',
            'nav.reviews': 'Reviews',
            'nav.contact': 'Contact Us',

            'hero.kicker': 'Multidisciplinary consulting for growth',
            'hero.title': 'We move with you toward a <span class="text-primary">DIGITAL FUTURE </span>.',
            'hero.typewriter.prefix': 'Growth through strategy, management and ',
            'hero.typewriter.highlight': 'TECHNOLOGY',
            'hero.description': 'At Geek Digital Consulting, we offer business coaching and web development to turn your vision into a profitable reality. We lead innovation with measurable plans and results.',
            'hero.cta': 'View solutions',
            'hero.ctaSecondary': 'Book a consultation',
            'hero.proof1.number': '3',
            'hero.proof1.label': 'connected pillars',
            'hero.proof2.number': '+5',
            'hero.proof2.label': 'support areas',
            'hero.proof3.number': '1',
            'hero.proof3.label': 'goal: growth',
            'hero.visual.destination': 'Destination',
            'hero.visual.growth': 'Client growth',
            'hero.visual.core': 'Guides, connects and measures',
            'hero.visual.pillar1': 'Commercial strategy',
            'hero.visual.pillar2': 'Administrative management',
            'hero.visual.pillar3': 'Digital transformation',
            'hero.visual.chip1': 'Diagnosis',
            'hero.visual.chip2': 'Sales',
            'hero.visual.chip3': 'Processes',
            'hero.visual.chip4': 'Content',
            'hero.visual.chip5': 'Web',
            'hero.visual.chip6': 'Automation',
            'hero.visual.chip7': 'Measurement',

            'about.title': 'Our Mission: <span class="text-primary">Building Digital Success Together</span>',
            'about.description': 'We are a multidisciplinary consulting firm that supports professionals and companies in their growth, integrating commercial strategy, administrative management and digital transformation with creative, practical and measurable solutions.',

            'mobileMission.eyebrow': 'ONE CONNECTED TEAM',
            'mobileMission.headline': 'Strategy, management and technology.<br><span>Connected for growth.</span>',
            'mobileMission.summary': 'We bring together what your business needs into one clear, practical and measurable path.',
            'mobileMission.float1': 'Strategy',
            'mobileMission.float2': 'Management',
            'mobileMission.float3': 'Technology',
            'mobileMission.float4': 'Measurement',
            'mobileMission.core': 'Guides, connects and measures',
            'mobileMission.tab1': 'Strategy',
            'mobileMission.tab2': 'Management',
            'mobileMission.tab3': 'Technology',
            'mobileMission.strategy.kicker': 'COMMERCIAL GROWTH',
            'mobileMission.strategy.title': 'We turn goals into a clear path.',
            'mobileMission.strategy.copy': 'We define how to attract, convert and retain customers through actions you can measure.',
            'mobileMission.management.kicker': 'ORDER AND CONTROL',
            'mobileMission.management.title': 'We make your operation simpler.',
            'mobileMission.management.copy': 'We organize information and processes so you can make better decisions with less friction.',
            'mobileMission.technology.kicker': 'DIGITAL TRANSFORMATION',
            'mobileMission.technology.title': 'Technology works for your business.',
            'mobileMission.technology.copy': 'We connect tools, web and automation to reduce manual work and help you move faster.',
            'mobileMission.ctaPrimary': 'Explore services',
            'mobileMission.ctaSecondary': 'Book a consultation',
            'mission.panel.eyebrow': 'Destination',
            'mission.panel.title': 'Client growth',
            'mission.panel.subtitle': 'We support every stage of your business so you can grow with clarity, efficiency and measurable results.',
            'mission.panel.coreBrand': 'GEEK',
            'mission.panel.coreText': 'Guides, connects and measures',
            'mission.card1.title': 'Commercial strategy',
            'mission.card1.desc': 'We define the path to attract, convert and retain your customers.',
            'mission.card2.title': 'Administrative management',
            'mission.card2.desc': 'We optimize processes, organize your information and help you make better decisions.',
            'mission.card3.title': 'Digital transformation',
            'mission.card3.desc': 'We take your company to the next level with technology, innovation and useful tools.',
            'about.card1.title': 'Strategic Vision',
            'about.card1.desc': 'We turn your vision into a tailored digital plan aligned with your business goals.',
            'about.card2.title': 'Teamwork',
            'about.card2.desc': 'We believe digital success is built together, supporting you at every stage of the process.',
            'about.card3.title': 'Measurable Results',
            'about.card3.desc': 'We focus on practical actions that create real impact: more efficiency, more clients and more growth.',

            'services.title': 'Services Tailored <span class="text-primary">to Your Success</span>',
            'services.subtitle': 'We offer complete digital solutions so your business can adapt and grow in the digital era.',
            'servicesStory.eyebrow': 'Essential services',
            'servicesStory.title': 'From a specific need to a solution that moves your business forward.',
            'servicesStory.description': 'Explore Geek’s five essential services and see how marketing, management, and technology connect to build a solution around your business.',
            'servicesStory.current': 'Current service',
            'servicesStory.categoryMarketing': 'Digital marketing',
            'servicesStory.categoryGrowth': 'Commercial growth',
            'servicesStory.categoryOperations': 'Operations',
            'servicesStory.categoryControl': 'Internal control',
            'servicesStory.categoryTechnology': 'Applied technology',
            'servicesStory.hint': 'Scroll to explore',
            'servicesStory.service1.title': 'Social Media',
            'servicesStory.service1.desc': 'We design digital presence, content, and campaigns so your business communicates better, gains visibility, and generates opportunities.',
            'servicesStory.service1.detail': 'We plan content, define a consistent visual direction, and measure performance to build a community that trusts your brand and turns attention into opportunities.',
            'servicesStory.service2.title': 'Commercial Management',
            'servicesStory.service2.desc': 'We organize your sales process, customer follow-up, and opportunities to convert every contact more effectively.',
            'servicesStory.service2.detail': 'We structure your sales funnel, centralize prospects, and follow every opportunity so your team can sell with greater clarity and continuity.',
            'servicesStory.service3.title': 'Process Management',
            'servicesStory.service3.desc': 'We map workflows, detect bottlenecks, and define a clearer and more efficient way to operate.',
            'servicesStory.service3.detail': 'We document the current process, identify unnecessary steps, and design improvements that reduce time, errors, and dependence on manual work.',
            'servicesStory.service4.title': 'Administrative Management',
            'servicesStory.service4.desc': 'We digitize records, inventories, documents, and reports to improve internal business control.',
            'servicesStory.service4.detail': 'We connect records, inventory, and reports in an organized system so information stays available, current, and ready for better decisions.',
            'servicesStory.service5.title': 'Technology',
            'servicesStory.service5.desc': 'We create digital tools, automations, and simple systems that reduce manual work and better connect your operations.',
            'servicesStory.service5.detail': 'We develop web solutions, automations, and integrations adapted to your operation so technology simplifies work and supports sustainable growth.',
            'servicesStory.backLabel': 'How we help',
            'servicesStory.flipHint': 'Hover to discover more',
            'servicesStory.stackLabel': 'Geek services carousel',
            'servicesStory.moreInfo': 'More information',
            'services.card1.title': 'Digital Strategy',
            'services.card1.desc': 'We design personalized plans to increase your visibility and attract clients.',
            'services.card2.title': 'Branding and Design',
            'services.card2.desc': 'We create coherent and memorable visual identities: logos, covers and downloadable materials.',
            'services.card3.title': 'Web Development',
            'services.card3.desc': 'Fast, modern and SEO-optimized websites. From landing pages to online stores.',
            'services.card4.title': 'Content Production',
            'services.card4.desc': 'Planning and execution of content for social media, podcasts and digital channels.',
            'services.card5.title': 'Administrative Management and Inventory',
            'services.card5.desc': 'We help digitize documents, financial reports and internal operations to improve business control.',
            'services.card6.title': 'Business Process Management',
            'services.card6.desc': 'We analyze and optimize workflows, identify bottlenecks and propose digital solutions.',
            'services.card7.title': 'Commercial Management',
            'services.card7.desc': 'We design strategies to improve sales, organize customer databases and apply CRM tools.',
            'services.card8.title': 'Executive and Business Coaching',
            'services.card8.desc': 'We support leaders and entrepreneurs in strategic decisions, skill development and long-term vision.',
            'services.card9.title': 'Team Coaching',
            'services.card9.desc': 'We strengthen communication, motivation and team synergy to achieve better results together.',
            'servicesShowcase.eyebrow': 'Connected solutions',
            'servicesShowcase.phase1.kicker': 'Stage 01',
            'servicesShowcase.phase1.title': 'Digital presence and brand',
            'servicesShowcase.phase1.desc': 'First, we help your business look professional, be understood quickly and attract better opportunities.',
            'servicesShowcase.phase2.kicker': 'Stage 02',
            'servicesShowcase.phase2.title': 'Content and internal operations',
            'servicesShowcase.phase2.desc': 'Then we organize operations, processes and communication so growth becomes sustainable.',
            'servicesShowcase.phase3.kicker': 'Stage 03',
            'servicesShowcase.phase3.title': 'Sales, leadership and teams',
            'servicesShowcase.phase3.desc': 'Finally, we strengthen commercial management, strategic decisions and teamwork.',
            'servicesShowcase.hint': 'Scroll to explore',
            'servicesShowcase.included': 'Key services included:',
            'servicesShowcase.tag.strategy': 'Strategy',
            'servicesShowcase.tag.brand': 'Brand',
            'servicesShowcase.tag.web': 'Web',
            'servicesShowcase.tag.content': 'Content',
            'servicesShowcase.tag.admin': 'Management',
            'servicesShowcase.tag.processes': 'Processes',
            'servicesShowcase.tag.sales': 'Sales',
            'servicesShowcase.tag.leadership': 'Leadership',
            'servicesShowcase.tag.team': 'Team',
            'services.card1.feature1': 'Digital presence assessment',
            'services.card1.feature2': 'Channel-based action plan',
            'services.card1.feature3': 'Metrics and improvement recommendations',
            'services.card2.feature1': 'Consistent visual identity',
            'services.card2.feature2': 'Design of assets and materials',
            'services.card2.feature3': 'Guidelines to communicate better',
            'services.card3.feature1': 'Landing pages and corporate websites',
            'services.card3.feature2': 'Conversion and SEO optimization',
            'services.card3.feature3': 'Integration with forms and digital channels',
            'services.card4.feature1': 'Editorial calendar and scripts',
            'services.card4.feature2': 'Content assets for social media and campaigns',
            'services.card4.feature3': 'Reach and engagement measurement',
            'services.card5.feature1': 'Document organization',
            'services.card5.feature2': 'Inventory and reporting support',
            'services.card5.feature3': 'Management and control templates',
            'services.card6.feature1': 'Process mapping',
            'services.card6.feature2': 'Bottleneck identification',
            'services.card6.feature3': 'Workflow digitalization',
            'services.card7.feature1': 'Commercial diagnosis',
            'services.card7.feature2': 'Customer database organization',
            'services.card7.feature3': 'Loyalty strategies',
            'services.card8.feature1': 'Strategic clarity for decisions',
            'services.card8.feature2': 'Executive skill development',
            'services.card8.feature3': 'Support for sustainable growth',
            'services.card9.feature1': 'Internal communication and coordination',
            'services.card9.feature2': 'Team motivation and commitment',
            'services.card9.feature3': 'Dynamics to improve results',

            'reviews.title': 'Our Clients <span class="text-primary">Confirm It</span>',
            'reviews.subtitle': '98% of our clients come back for new projects with us. Your satisfaction is our most important metric.',
            'reviews.card1.role': 'Digital medical communication',
            'reviews.card1.text': '"Geek transformed the way I communicate medical information. They helped me turn complex concepts into clear and attractive content for social media and launch a series of educational videos. Engagement grew, I received more inquiries and my posts now reach audiences I could not reach before. Professionalism, respect for technical content and creativity: a perfect combination. Thanks to them, my channel is already a local reference in preventive health."',
            'reviews.card2.role': 'Life coaching',
            'reviews.card2.text': '"Thanks to life coaching with Geek, I was able to organize my personal and professional goals clearly. Their sessions helped me make decisions with confidence, overcome blocks and gain self-trust. Now I feel that I move forward with purpose and balance in every area of my life."',
            'reviews.card3.role': 'Grocery store owner',
            'reviews.card3.text': '"Before working with Geek, my store was just one of many; we did not know how to stand out or sell online. The Geek team helped us with branding, product photos and a simple social media strategy. In three months, our delivery sales increased noticeably and customers began to recognize the brand. What I value most is their practical approach: small, measurable actions that delivered real results. I recommend Geek to anyone who wants to grow without complications."',

            'contact.title': 'Schedule Your <span class="text-secondary">Free Consultation</span>',
            'contact.subtitle': 'Book a free strategic session with our team.',
            'contact.cardTitle': 'Schedule a Meeting with GEEK',
            'contact.cardDesc': 'Check the team’s real availability and request a time. An advisor will review your details before confirming the meeting.',
            'contact.mobileCta': 'Choose date and time',
            'contact.mobileNote': 'The calendar will open in a new window.',

            'footer.contact': 'Contact',
            'footer.phone': 'Phone:',
            'footer.follow': 'Follow Us',
            'footer.copyright': '© 2026 Geek. All rights reserved.',

            'cart.title': '<i class="fas fa-shopping-basket mr-3"></i> My Quotation List',
            'cart.selectedServices': 'Selected Services',
            'cart.empty': 'Your quotation list is empty.',
            'cart.contactData': 'Your Contact Information',
            'cart.placeholderName': 'Your Full Name',
            'cart.placeholderEmail': 'Your Email Address',
            'cart.placeholderPhone': 'Your WhatsApp Number (+1...)',
            'cart.placeholderMessage': 'Do you have any specific question? (Optional)',
            'cart.sendButton': '<i class="fab fa-whatsapp mr-2 text-2xl"></i> Send Quick Quote Request',
            'cart.added': 'Added to Quote',
            'cart.add': 'Add to Cart',
            'cart.removeItem': 'Remove',
            'cart.confirmClear': 'Are you sure you want to clear your entire quotation list?',
            'cart.successMessage': '{name} added to the list.',
            'cart.whatsappIntro': 'Hello Geek! I am requesting a formal quote for the following services:',
            'cart.whatsappServices': 'Selected Services:',
            'cart.whatsappData': 'My Information:',
            'cart.whatsappName': 'Name',
            'cart.whatsappPhone': 'Phone',
            'cart.whatsappEmail': 'Email',
            'cart.whatsappExtra': 'Additional Message',

            'common.showMore': 'Show more',
            'common.showLess': 'Show less',

            'whatsapp.fabMessage': 'Hello, I am interested in your services and need a consultation.',

            'aria.darkMode': 'Toggle dark mode',
            'aria.colorPicker': 'Select color',
            'aria.cart': 'View quotation cart',
            'aria.menu': 'Open menu',
            'aria.region': 'Change region',
            'aria.closeRegion': 'Close region selector',
            'aria.closeCart': 'Close quotation cart',
            'aria.fiveStars': '5-star rating',
            'aria.whatsapp': 'Start WhatsApp chat',
            'aria.facebook': 'Follow us on Facebook',
            'aria.instagram': 'Follow us on Instagram',

            'alt.logoLight': 'Geek logo',
            'alt.logoDark': 'Geek logo in dark mode',
            'alt.heroImage': 'Geek team working on digital solutions',
            'alt.service1': 'Digital strategy icon',
            'alt.service2': 'Branding and design icon',
            'alt.service3': 'Web development icon',
            'alt.service4': 'Content production icon',
            'alt.service5': 'Administrative management icon',
            'alt.service6': 'Business processes icon',
            'alt.service7': 'Commercial management icon',
            'alt.service8': 'Executive coaching icon',
            'alt.service9': 'Team coaching icon',
            'alt.luis': 'Avatar of Dr. Luis Paredes',
            'alt.julia': 'Avatar of Julia Ramirez',
            'alt.maria': 'Avatar of María Gomez'
        },
        zh: {
            'meta.title': 'Geek | 数字咨询、网站开发与商业教练',
            'meta.description': 'Geek 是一家数字咨询公司，提供战略、网站开发、品牌设计、行政管理和商业教练服务，帮助企业和专业人士成长。',
            'meta.ogTitle': 'Geek | 数字咨询、商业教练与网站开发',
            'meta.ogDescription': 'Geek：数字咨询与商业教练。我们提供战略、网站开发、品牌设计和行政管理，陪伴您迈向成功。',
            'schema.description': '一家融合商业战略、行政管理与数字化转型的多学科咨询公司。',

            'region.modalTitle': '选择您的地区',
            'region.modalSubtitle': '我们将根据您的选择显示合适的语言、旗帜和浏览体验。',
            'region.change': '更改地区',
            'region.current': '当前地区',
            'region.helper': '之后您可以通过右上角的旗帜随时更改。',
            'region.boDesc': '玻利维亚西班牙语',
            'region.esDesc': '西班牙西班牙语',
            'region.usDesc': '美国英语',
            'region.cnDesc': '简体中文',

            'nav.home': '首页',
            'nav.about': '关于我们',
            'nav.services': '服务',
            'nav.reviews': '客户评价',
            'nav.contact': '联系我们',

            'hero.kicker': '助力增长的多学科咨询',
            'hero.title': '用战略、管理与技术推动您的业务<span class="text-primary">增长</span>。',
            'hero.typewriter.prefix': '以战略、管理和',
            'hero.typewriter.highlight': '技术实现增长',
            'hero.description': '我们将商业战略、行政管理与数字化转型连接成一个简单、实用、可衡量的系统，帮助您的企业更清晰地前进。',
            'hero.cta': '查看解决方案',
            'hero.ctaSecondary': '预约咨询',
            'hero.proof1.number': '3',
            'hero.proof1.label': '个连接支柱',
            'hero.proof2.number': '+5',
            'hero.proof2.label': '个支持领域',
            'hero.proof3.number': '1',
            'hero.proof3.label': '目标：增长',
            'hero.visual.destination': '目标',
            'hero.visual.growth': '客户增长',
            'hero.visual.core': '陪伴、连接并衡量',
            'hero.visual.pillar1': '商业战略',
            'hero.visual.pillar2': '行政管理',
            'hero.visual.pillar3': '数字化转型',
            'hero.visual.chip1': '诊断',
            'hero.visual.chip2': '销售',
            'hero.visual.chip3': '流程',
            'hero.visual.chip4': '内容',
            'hero.visual.chip5': '网站',
            'hero.visual.chip6': '自动化',
            'hero.visual.chip7': '衡量',

            'about.title': '我们的使命：<span class="text-primary">共同打造数字化成功</span>',
            'about.description': '我们是一家多学科咨询公司，陪伴专业人士和企业成长，将商业战略、行政管理和数字化转型与创意、实用、可衡量的解决方案相结合。',

            'mobileMission.eyebrow': '一个协同团队',
            'mobileMission.headline': '战略、管理与技术。<br><span>连接起来，共同成长。</span>',
            'mobileMission.summary': '我们把企业所需整合成一条清晰、务实且可衡量的成长路径。',
            'mobileMission.float1': '战略',
            'mobileMission.float2': '管理',
            'mobileMission.float3': '技术',
            'mobileMission.float4': '衡量',
            'mobileMission.core': '陪伴、连接并衡量',
            'mobileMission.tab1': '战略',
            'mobileMission.tab2': '管理',
            'mobileMission.tab3': '技术',
            'mobileMission.strategy.kicker': '商业增长',
            'mobileMission.strategy.title': '把目标转化为清晰的行动路径。',
            'mobileMission.strategy.copy': '通过可衡量的行动，明确如何吸引、转化并留住客户。',
            'mobileMission.management.kicker': '秩序与控制',
            'mobileMission.management.title': '让运营变得更简单。',
            'mobileMission.management.copy': '整理信息与流程，让你以更少阻力做出更好的决策。',
            'mobileMission.technology.kicker': '数字化转型',
            'mobileMission.technology.title': '让技术真正服务于你的业务。',
            'mobileMission.technology.copy': '连接工具、网站与自动化，减少手工工作并加快业务推进。',
            'mobileMission.ctaPrimary': '探索服务',
            'mobileMission.ctaSecondary': '预约咨询',
            'mission.panel.eyebrow': '目标',
            'mission.panel.title': '客户增长',
            'mission.panel.subtitle': '我们推动您业务的每个阶段，让增长更清晰、更高效，并且可衡量。',
            'mission.panel.coreBrand': 'GEEK',
            'mission.panel.coreText': '陪伴、连接并衡量',
            'mission.card1.title': '商业战略',
            'mission.card1.desc': '我们定义吸引、转化和留住客户的路径。',
            'mission.card2.title': '行政管理',
            'mission.card2.desc': '我们优化流程、整理信息，并帮助您做出更好的决策。',
            'mission.card3.title': '数字化转型',
            'mission.card3.desc': '我们用技术、创新和实用工具将企业提升到新阶段。',
            'about.card1.title': '战略视野',
            'about.card1.desc': '我们将您的愿景转化为符合业务目标的定制化数字计划。',
            'about.card2.title': '团队协作',
            'about.card2.desc': '我们相信数字化成功需要共同建设，并在每个阶段陪伴您。',
            'about.card3.title': '可衡量成果',
            'about.card3.desc': '我们专注于产生真实影响的实际行动：更高效率、更多客户和更大增长。',

            'services.title': '为您的成功<span class="text-primary">量身定制的服务</span>',
            'services.subtitle': '我们提供完整的数字化解决方案，帮助您的业务适应并成长于数字时代。',
            'servicesStory.eyebrow': '核心服务',
            'servicesStory.title': '从具体需求出发，打造推动业务发展的解决方案。',
            'servicesStory.description': '探索 Geek 的五项核心服务，了解营销、管理与技术如何协同，为您的企业打造量身定制的解决方案。',
            'servicesStory.current': '当前服务',
            'servicesStory.categoryMarketing': '数字营销',
            'servicesStory.categoryGrowth': '商业增长',
            'servicesStory.categoryOperations': '运营',
            'servicesStory.categoryControl': '内部管控',
            'servicesStory.categoryTechnology': '应用技术',
            'servicesStory.hint': '滚动以探索',
            'servicesStory.service1.title': '社交媒体',
            'servicesStory.service1.desc': '我们设计数字形象、内容和活动，帮助您的企业更好沟通、提升可见度并创造机会。',
            'servicesStory.service1.detail': '我们规划内容、统一视觉方向并衡量效果，帮助品牌建立值得信赖的社群，将关注转化为商业机会。',
            'servicesStory.service2.title': '商业管理',
            'servicesStory.service2.desc': '我们梳理销售流程、客户跟进和商机管理，让每一次联系更有效地转化。',
            'servicesStory.service2.detail': '我们整理销售漏斗、集中管理潜在客户并持续跟进商机，让团队以更清晰、连贯的方式推进销售。',
            'servicesStory.service3.title': '流程管理',
            'servicesStory.service3.desc': '我们梳理工作流程、发现瓶颈，并定义更清晰高效的运营方式。',
            'servicesStory.service3.detail': '我们记录现有流程、识别不必要步骤并设计改进方案，以减少时间、错误及对人工操作的依赖。',
            'servicesStory.service4.title': '行政管理',
            'servicesStory.service4.desc': '我们数字化记录、库存、文件和报告，提升企业内部管控。',
            'servicesStory.service4.detail': '我们将记录、库存与报告整合到有序系统中，使信息保持可用、及时并支持更好的决策。',
            'servicesStory.service5.title': '技术',
            'servicesStory.service5.desc': '我们创建数字工具、自动化和简洁系统，减少手工工作并更好连接运营。',
            'servicesStory.service5.detail': '我们根据实际运营开发网站、自动化和集成方案，让技术简化工作并支持业务持续增长。',
            'servicesStory.backLabel': '我们如何帮助您',
            'servicesStory.flipHint': '悬停查看更多',
            'servicesStory.stackLabel': 'Geek 服务轮播',
            'servicesStory.moreInfo': '更多信息',
            'services.card1.title': '数字战略',
            'services.card1.desc': '我们设计个性化方案，提升您的可见度并吸引客户。',
            'services.card2.title': '品牌与设计',
            'services.card2.desc': '我们打造一致且令人难忘的视觉识别：标志、封面和可下载素材。',
            'services.card3.title': '网站开发',
            'services.card3.desc': '快速、现代并经过 SEO 优化的网站。从落地页到在线商店。',
            'services.card4.title': '内容制作',
            'services.card4.desc': '为社交媒体、播客和数字渠道规划并执行内容。',
            'services.card5.title': '行政管理与库存',
            'services.card5.desc': '我们帮助数字化文件、财务报告和内部运营，以提升业务控制力。',
            'services.card6.title': '企业流程管理',
            'services.card6.desc': '我们分析并优化工作流程，识别瓶颈并提出数字化解决方案。',
            'services.card7.title': '商业管理',
            'services.card7.desc': '我们设计提升销售、整理客户数据库并应用 CRM 工具的策略。',
            'services.card8.title': '高管与商业教练',
            'services.card8.desc': '我们支持领导者和企业家进行战略决策、能力发展和长期规划。',
            'services.card9.title': '团队教练',
            'services.card9.desc': '我们加强团队沟通、动力和协同，以共同取得更好的结果。',
            'servicesShowcase.eyebrow': '连接式解决方案',
            'servicesShowcase.phase1.kicker': '阶段 01',
            'servicesShowcase.phase1.title': '数字形象与品牌',
            'servicesShowcase.phase1.desc': '首先，我们帮助您的业务呈现专业形象、被快速理解，并获得更好的机会。',
            'servicesShowcase.phase2.kicker': '阶段 02',
            'servicesShowcase.phase2.title': '内容与内部运营',
            'servicesShowcase.phase2.desc': '然后，我们梳理运营、流程和沟通，让增长更可持续。',
            'servicesShowcase.phase3.kicker': '阶段 03',
            'servicesShowcase.phase3.title': '销售、领导力与团队',
            'servicesShowcase.phase3.desc': '最后，我们强化商业管理、战略决策和团队协作。',
            'servicesShowcase.hint': '向下滚动探索',
            'servicesShowcase.included': '包含的关键服务：',
            'servicesShowcase.tag.strategy': '战略',
            'servicesShowcase.tag.brand': '品牌',
            'servicesShowcase.tag.web': '网站',
            'servicesShowcase.tag.content': '内容',
            'servicesShowcase.tag.admin': '管理',
            'servicesShowcase.tag.processes': '流程',
            'servicesShowcase.tag.sales': '销售',
            'servicesShowcase.tag.leadership': '领导力',
            'servicesShowcase.tag.team': '团队',
            'services.card1.feature1': '数字形象诊断',
            'services.card1.feature2': '按渠道制定行动计划',
            'services.card1.feature3': '指标与改进建议',
            'services.card2.feature1': '一致的视觉识别',
            'services.card2.feature2': '设计素材与宣传材料',
            'services.card2.feature3': '优化沟通的品牌规范',
            'services.card3.feature1': '落地页与企业网站',
            'services.card3.feature2': '转化率与 SEO 优化',
            'services.card3.feature3': '表单与数字渠道集成',
            'services.card4.feature1': '内容日历与脚本',
            'services.card4.feature2': '社交媒体与活动素材',
            'services.card4.feature3': '覆盖率与互动衡量',
            'services.card5.feature1': '文档整理',
            'services.card5.feature2': '库存与报告支持',
            'services.card5.feature3': '管理与控制模板',
            'services.card6.feature1': '流程梳理',
            'services.card6.feature2': '瓶颈识别',
            'services.card6.feature3': '工作流数字化',
            'services.card7.feature1': '商业诊断',
            'services.card7.feature2': '客户数据库整理',
            'services.card7.feature3': '客户忠诚度策略',
            'services.card8.feature1': '提升决策的战略清晰度',
            'services.card8.feature2': '管理能力发展',
            'services.card8.feature3': '可持续增长陪伴',
            'services.card9.feature1': '内部沟通与协调',
            'services.card9.feature2': '团队动力与承诺',
            'services.card9.feature3': '提升结果的团队活动',

            'reviews.title': '我们的客户<span class="text-primary">亲自证明</span>',
            'reviews.subtitle': '98% 的客户会再次与我们合作。您的满意度是我们最重要的指标。',
            'reviews.card1.role': '数字医疗传播',
            'reviews.card1.text': '“Geek 改变了我传播医疗信息的方式。他们帮助我把复杂概念转化为清晰、有吸引力的社交媒体内容，并推出了一系列教育视频。互动率提升了，我收到了更多咨询，现在我的发布内容能够触达以前无法触达的受众。专业、尊重技术内容并富有创造力：这是完美的组合。多亏他们，我的频道已经成为本地预防健康领域的参考。”',
            'reviews.card2.role': '生活教练',
            'reviews.card2.text': '“通过 Geek 的生活教练服务，我能够清晰地整理个人和职业目标。他们的课程帮助我更有信心地做决定，克服障碍，并增强自信。现在我感觉自己在生活的每个方面都更有目标、更平衡地前进。”',
            'reviews.card3.role': '杂货店店主',
            'reviews.card3.text': '“在与 Geek 合作之前，我的店只是众多店铺中的一家；我们不知道如何脱颖而出，也不知道如何在线销售。Geek 团队帮助我们进行品牌建设、产品拍摄和简单的社交媒体策略。三个月内，我们的配送订单销售明显增长，客户也开始识别我们的品牌。我最看重的是他们务实的方法：小而可衡量的行动带来了真实结果。我推荐 Geek 给任何想轻松成长的人。”',

            'contact.title': '预约您的<span class="text-secondary">免费咨询</span>',
            'contact.subtitle': '与我们的团队预约一次免费的战略会议。',
            'contact.cardTitle': '与 GEEK 预约会议',
            'contact.cardDesc': '查看团队的实际可用时间并提交预约申请。顾问会在确认会议前审核您的信息。',
            'contact.mobileCta': '选择日期和时间',
            'contact.mobileNote': '日历将在新窗口中打开。',

            'footer.contact': '联系方式',
            'footer.phone': '电话：',
            'footer.follow': '关注我们',
            'footer.copyright': '© 2026 Geek。保留所有权利。',

            'cart.title': '<i class="fas fa-shopping-basket mr-3"></i> 我的报价清单',
            'cart.selectedServices': '已选服务',
            'cart.empty': '您的报价清单为空。',
            'cart.contactData': '您的联系信息',
            'cart.placeholderName': '您的全名',
            'cart.placeholderEmail': '您的电子邮箱',
            'cart.placeholderPhone': '您的 WhatsApp 号码（+86...）',
            'cart.placeholderMessage': '您有具体问题吗？（可选）',
            'cart.sendButton': '<i class="fab fa-whatsapp mr-2 text-2xl"></i> 发送快速报价请求',
            'cart.added': '已加入报价',
            'cart.add': '加入购物车',
            'cart.removeItem': '移除',
            'cart.confirmClear': '您确定要清空整个报价清单吗？',
            'cart.successMessage': '{name} 已加入清单。',
            'cart.whatsappIntro': '您好 Geek！我想为以下服务申请正式报价：',
            'cart.whatsappServices': '已选服务：',
            'cart.whatsappData': '我的信息：',
            'cart.whatsappName': '姓名',
            'cart.whatsappPhone': '电话',
            'cart.whatsappEmail': '邮箱',
            'cart.whatsappExtra': '补充信息',

            'common.showMore': '显示更多',
            'common.showLess': '收起',

            'whatsapp.fabMessage': '您好，我对你们的服务感兴趣，想预约咨询。',

            'aria.darkMode': '切换深色模式',
            'aria.colorPicker': '选择颜色',
            'aria.cart': '查看报价购物车',
            'aria.menu': '打开菜单',
            'aria.region': '更改地区',
            'aria.closeRegion': '关闭地区选择器',
            'aria.closeCart': '关闭报价购物车',
            'aria.fiveStars': '五星评价',
            'aria.whatsapp': '开始 WhatsApp 聊天',
            'aria.facebook': '在 Facebook 上关注我们',
            'aria.instagram': '在 Instagram 上关注我们',

            'alt.logoLight': 'Geek 标志',
            'alt.logoDark': '深色模式下的 Geek 标志',
            'alt.heroImage': 'Geek 团队正在制定数字解决方案',
            'alt.service1': '数字战略图标',
            'alt.service2': '品牌与设计图标',
            'alt.service3': '网站开发图标',
            'alt.service4': '内容制作图标',
            'alt.service5': '行政管理图标',
            'alt.service6': '企业流程图标',
            'alt.service7': '商业管理图标',
            'alt.service8': '高管教练图标',
            'alt.service9': '团队教练图标',
            'alt.luis': 'Luis Paredes 医生头像',
            'alt.julia': 'Julia Ramirez 头像',
            'alt.maria': 'María Gomez 头像'
        }
    };

    let currentRegion = DEFAULT_REGION;
    let modalBuilt = false;

    const isValidRegion = (value) => Object.prototype.hasOwnProperty.call(regions, value);

    function getUrlRegion() {
        try {
            const params = new URLSearchParams(window.location.search);
            const region = params.get('region');
            return isValidRegion(region) ? region : null;
        } catch (error) {
            return null;
        }
    }

    function getStoredRegion() {
        const stored = localStorage.getItem(STORAGE_KEY);
        return isValidRegion(stored) ? stored : null;
    }

    function t(key, fallback = '') {
        const lang = regions[currentRegion]?.language || 'es';
        return translations[lang]?.[key] || translations.es[key] || fallback || key;
    }

    function setMetaByName(name, content) {
        let meta = document.querySelector(`meta[name="${name}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('name', name);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }

    function setMetaByProperty(property, content) {
        let meta = document.querySelector(`meta[property="${property}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('property', property);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }

    function setTextContent(selector, value) {
        const element = document.querySelector(selector);
        if (element) element.textContent = value;
    }

    function applyTextTranslations() {
        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.getAttribute('data-i18n');
            element.textContent = t(key, element.textContent.trim());
        });

        document.querySelectorAll('[data-i18n-html]').forEach((element) => {
            const key = element.getAttribute('data-i18n-html');
            element.innerHTML = t(key, element.innerHTML.trim());
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.setAttribute('placeholder', t(key, element.getAttribute('placeholder') || ''));
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
            const key = element.getAttribute('data-i18n-aria-label');
            element.setAttribute('aria-label', t(key, element.getAttribute('aria-label') || ''));
        });

        document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
            const key = element.getAttribute('data-i18n-alt');
            element.setAttribute('alt', t(key, element.getAttribute('alt') || ''));
        });

        document.querySelectorAll('[data-i18n-title]').forEach((element) => {
            const key = element.getAttribute('data-i18n-title');
            element.setAttribute('title', t(key, element.getAttribute('title') || ''));
        });
    }

    function applySeo(region) {
        const info = regions[region];
        document.title = t('meta.title');
        setMetaByName('description', t('meta.description'));
        setMetaByProperty('og:title', t('meta.ogTitle'));
        setMetaByProperty('og:description', t('meta.ogDescription'));
        setMetaByProperty('og:locale', info.locale);
        setMetaByName('twitter:title', t('meta.ogTitle'));
        setMetaByName('twitter:description', t('meta.ogDescription'));

        const schema = document.getElementById('organization-schema');
        if (schema) {
            const data = {
                '@context': 'https://schema.org',
                '@type': 'Organization',
                name: 'Geek',
                url: 'https://geek.bo/',
                logo: 'https://geek.bo/images/logo.png',
                description: t('schema.description'),
                contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+591-67540115',
                    contactType: 'customer service'
                },
                sameAs: [
                    'https://www.facebook.com/GeekUser',
                    'https://www.instagram.com/soy.geek.bo/'
                ]
            };
            schema.textContent = JSON.stringify(data, null, 2);
        }
    }

    function updateFlagButton(region) {
        const info = regions[region];
        const button = document.getElementById('region-toggle');
        const img = document.getElementById('region-flag-img');
        const fallback = document.getElementById('region-flag-fallback');

        if (button) {
            button.setAttribute('aria-label', `${t('region.change')}: ${info.countryLabel}`);
            button.setAttribute('title', `${t('region.change')}: ${info.countryLabel}`);
        }

        if (fallback) {
            fallback.textContent = info.fallbackFlag;
            fallback.classList.add('hidden');
        }

        if (img) {
            img.classList.remove('hidden');
            img.alt = `${t('region.current')}: ${info.countryLabel}`;
            img.src = info.flag;
            img.onerror = () => {
                img.classList.add('hidden');
                if (fallback) fallback.classList.remove('hidden');
            };
            img.onload = () => {
                img.classList.remove('hidden');
                if (fallback) fallback.classList.add('hidden');
            };
        }
    }

    function updateWhatsAppFab() {
        const whatsapp = document.getElementById('whatsapp-fab');
        if (!whatsapp) return;
        const message = encodeURIComponent(t('whatsapp.fabMessage'));
        whatsapp.href = `https://wa.me/59167540115?text=${message}`;
    }

    function phoneInfo(region = currentRegion) {
        return regions[isValidRegion(region) ? region : DEFAULT_REGION] || regions[DEFAULT_REGION];
    }

    function normalizePhoneForRegion(value, region = currentRegion) {
        const raw = String(value || '').trim();
        if (!raw) return { raw: '', display: '', normalized: '', valid: false, empty: true, region: isValidRegion(region) ? region : DEFAULT_REGION };

        const info = phoneInfo(region);
        const countryCode = String(info.phoneCountryCode || info.phonePrefix || '').replace(/\D/g, '');
        const nationalLengths = Array.isArray(info.phoneNationalLengths) ? info.phoneNationalLengths.map(Number) : [];
        const explicitInternational = /^\s*\+/.test(raw) || /^\s*00/.test(raw);
        let digits = raw.replace(/\D/g, '');

        if (/^\s*00/.test(raw) && digits.startsWith('00')) digits = digits.slice(2);

        let regionalShapeValid = true;
        if (!explicitInternational && countryCode) {
            const looksAlreadyInternational = digits.startsWith(countryCode)
                && nationalLengths.some((length) => digits.length === countryCode.length + length);
            const looksKnownInternational = Object.values(regions).some((candidate) => {
                const cc = String(candidate.phoneCountryCode || candidate.phonePrefix || '').replace(/\D/g, '');
                const lengths = Array.isArray(candidate.phoneNationalLengths) ? candidate.phoneNationalLengths.map(Number) : [];
                return cc && digits.startsWith(cc) && lengths.some((length) => digits.length === cc.length + length);
            });

            if (!looksAlreadyInternational) {
                if (nationalLengths.includes(digits.length)) {
                    digits = `${countryCode}${digits}`;
                } else if (digits.startsWith('0') && nationalLengths.includes(digits.length - 1)) {
                    digits = `${countryCode}${digits.slice(1)}`;
                } else if (!looksKnownInternational) {
                    regionalShapeValid = false;
                }
            }
        }

        const valid = regionalShapeValid && digits.length >= 8 && digits.length <= 15;
        return {
            raw,
            display: valid ? `+${digits}` : raw,
            normalized: valid ? digits : '',
            valid,
            empty: false,
            region: isValidRegion(region) ? region : DEFAULT_REGION
        };
    }

    function phonePlaceholder(region = currentRegion, { compact = false } = {}) {
        const info = phoneInfo(region);
        const example = info.phoneExample || `${info.phonePrefix || '+591'} ...`;
        if (compact) return example;
        const labels = {
            es: `Tu Número de WhatsApp (${example})`,
            en: `Your WhatsApp Number (${example})`,
            zh: `您的 WhatsApp 号码（${example}）`
        };
        return labels[info.language] || labels.es;
    }

    function phoneValidationMessage(region = currentRegion) {
        const info = phoneInfo(region);
        const example = info.phoneExample || `${info.phonePrefix || '+591'} ...`;
        const labels = {
            es: `Introduce un número válido para la región seleccionada (ej. ${example}) o usa el prefijo internacional +CC.`,
            en: `Enter a valid number for the selected region (e.g. ${example}) or use the international +CC prefix.`,
            zh: `请输入所选地区的有效号码（例如 ${example}），或使用国际区号 +CC。`
        };
        return labels[info.language] || labels.es;
    }

    function validatePhoneInput(input, region = currentRegion, { normalize = true } = {}) {
        if (!input) return { valid: true, empty: true, display: '', normalized: '' };
        const current = isValidRegion(region) ? region : (input.dataset.geekPhoneRegion || currentRegion || DEFAULT_REGION);
        const result = normalizePhoneForRegion(input.value, current);
        if (result.empty) {
            input.dataset.geekPhoneNormalized = '';
            input.setCustomValidity('');
            return result;
        }
        if (!result.valid) {
            input.dataset.geekPhoneNormalized = '';
            input.setCustomValidity(phoneValidationMessage(current));
            return result;
        }
        input.setCustomValidity('');
        input.dataset.geekPhoneNormalized = result.normalized;
        if (normalize) input.value = result.display;
        return result;
    }

    function configurePhoneInput(input, region = currentRegion, options = {}) {
        if (!input) return;
        const compact = Boolean(options.compact || input.id === 'geek-booking-phone');
        input.setAttribute('inputmode', 'tel');
        input.setAttribute('autocomplete', 'tel');
        input.dataset.geekPhoneRegion = isValidRegion(region) ? region : DEFAULT_REGION;
        input.placeholder = compact ? phonePlaceholder(region, { compact: true }) : phonePlaceholder(region);

        if (!input.dataset.geekPhoneBound) {
            input.dataset.geekPhoneBound = '1';
            input.addEventListener('blur', () => validatePhoneInput(input, input.dataset.geekPhoneRegion || currentRegion, { normalize: true }));
            input.addEventListener('input', () => {
                input.dataset.geekPhoneNormalized = '';
                input.setCustomValidity('');
            });
        }
    }

    function refreshPhoneInputs(region = currentRegion) {
        const selectors = [
            '#user-phone',
            '#geek-booking-phone',
            '#quick-user-phone',
            'input[data-geek-phone]'
        ];
        const seen = new Set();
        selectors.forEach((selector) => {
            document.querySelectorAll(selector).forEach((input) => {
                if (seen.has(input)) return;
                seen.add(input);
                configurePhoneInput(input, region, { compact: input.id === 'geek-booking-phone' });
            });
        });
    }

    function updatePhonePlaceholder(region) {
        refreshPhoneInputs(region);
    }

    function applyTranslations(region) {
        if (!isValidRegion(region)) region = DEFAULT_REGION;
        currentRegion = region;
        const info = regions[currentRegion];
        const langCode = info.language === 'zh' ? 'zh-CN' : info.language;

        document.documentElement.lang = langCode;
        document.documentElement.dataset.region = currentRegion;
        document.documentElement.dataset.language = info.language;

        applyTextTranslations();
        applySeo(currentRegion);
        updateFlagButton(currentRegion);
        updateWhatsAppFab();
        updatePhonePlaceholder(currentRegion);
        updateModalActiveState();

        document.dispatchEvent(new CustomEvent('geek:languageChanged', {
            detail: {
                region: currentRegion,
                language: info.language
            }
        }));
    }

    function getRegionCardsMarkup() {
        return Object.values(regions).map((region) => {
            const descKey = `region.${region.id}Desc`;
            return `
                <button type="button" class="region-option" data-region-option="${region.id}">
                    <span class="region-option-flag-wrap">
                        <img class="region-option-flag" src="${region.flag}" alt="${region.label}">
                        <span class="region-option-fallback hidden">${region.fallbackFlag}</span>
                    </span>
                    <span class="region-option-copy">
                        <strong>${region.label}</strong>
                        <small data-region-desc="${descKey}">${t(descKey)}</small>
                    </span>
                </button>
            `;
        }).join('');
    }

    function buildRegionModal() {
        if (modalBuilt) return;
        const modal = document.createElement('div');
        modal.id = 'region-modal';
        modal.className = 'region-modal hidden';
        modal.innerHTML = `
            <div class="region-modal-backdrop" data-close-region-modal></div>
            <div class="region-modal-card" role="dialog" aria-modal="true" aria-labelledby="region-modal-title">
                <button type="button" class="region-modal-close" data-close-region-modal aria-label="${t('aria.closeRegion')}">&times;</button>
                <div class="region-modal-heading">
                    <p class="region-modal-eyebrow">Geek Global</p>
                    <h2 id="region-modal-title">${t('region.modalTitle')}</h2>
                    <p id="region-modal-subtitle">${t('region.modalSubtitle')}</p>
                </div>
                <div class="region-options-grid">
                    ${getRegionCardsMarkup()}
                </div>
                <p class="region-modal-helper" id="region-modal-helper">${t('region.helper')}</p>
            </div>
        `;
        document.body.appendChild(modal);
        modalBuilt = true;

        modal.querySelectorAll('[data-region-option]').forEach((button) => {
            const region = button.getAttribute('data-region-option');
            const img = button.querySelector('.region-option-flag');
            const fallback = button.querySelector('.region-option-fallback');

            if (img && fallback) {
                img.addEventListener('error', () => {
                    img.classList.add('hidden');
                    fallback.classList.remove('hidden');
                });
                img.addEventListener('load', () => {
                    img.classList.remove('hidden');
                    fallback.classList.add('hidden');
                });
            }

            button.addEventListener('click', () => changeRegion(region));
        });

        modal.querySelectorAll('[data-close-region-modal]').forEach((element) => {
            element.addEventListener('click', closeRegionModal);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeRegionModal();
        });
    }

    function updateModalTexts() {
        const modal = document.getElementById('region-modal');
        if (!modal) return;
        setTextContent('#region-modal-title', t('region.modalTitle'));
        setTextContent('#region-modal-subtitle', t('region.modalSubtitle'));
        setTextContent('#region-modal-helper', t('region.helper'));
        const close = modal.querySelector('.region-modal-close');
        if (close) close.setAttribute('aria-label', t('aria.closeRegion'));
        modal.querySelectorAll('[data-region-desc]').forEach((element) => {
            element.textContent = t(element.getAttribute('data-region-desc'));
        });
    }

    function updateModalActiveState() {
        const modal = document.getElementById('region-modal');
        if (!modal) return;
        updateModalTexts();
        modal.querySelectorAll('[data-region-option]').forEach((button) => {
            const isActive = button.getAttribute('data-region-option') === currentRegion;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    function openRegionModal() {
        buildRegionModal();
        updateModalActiveState();
        const modal = document.getElementById('region-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        document.body.classList.add('region-modal-open');
        setTimeout(() => {
            modal.querySelector('[data-region-option]')?.focus();
        }, 60);
    }

    function closeRegionModal() {
        const modal = document.getElementById('region-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        document.body.classList.remove('region-modal-open');
    }

    function changeRegion(region) {
        if (!isValidRegion(region)) return;
        localStorage.setItem(STORAGE_KEY, region);
        applyTranslations(region);
        closeRegionModal();
    }

    function init() {
        buildRegionModal();

        const regionFromUrl = getUrlRegion();
        const storedRegion = getStoredRegion();
        const shouldShowModal = !regionFromUrl && !storedRegion;
        const initialRegion = regionFromUrl || storedRegion || DEFAULT_REGION;

        if (regionFromUrl) {
            localStorage.setItem(STORAGE_KEY, regionFromUrl);
        }

        applyTranslations(initialRegion);

        const regionToggle = document.getElementById('region-toggle');
        if (regionToggle) {
            regionToggle.addEventListener('click', openRegionModal);
        }

        if (shouldShowModal) {
            setTimeout(openRegionModal, 450);
        }
    }

    window.GeekI18n = {
        t,
        regions,
        translations,
        getRegion: () => currentRegion,
        getLanguage: () => regions[currentRegion]?.language || 'es',
        getRegionInfo: (region = currentRegion) => ({ ...phoneInfo(region) }),
        normalizePhone: (value, region = currentRegion) => normalizePhoneForRegion(value, region),
        phonePlaceholder: (region = currentRegion, options = {}) => phonePlaceholder(region, options),
        validatePhoneInput: (input, region = currentRegion, options = {}) => validatePhoneInput(input, region, options),
        configurePhoneInput: (input, region = currentRegion, options = {}) => configurePhoneInput(input, region, options),
        refreshPhoneInputs: (region = currentRegion) => refreshPhoneInputs(region),
        changeRegion,
        openRegionSelector: openRegionModal,
        applyTranslations
    };

    document.addEventListener('DOMContentLoaded', init);
})();
