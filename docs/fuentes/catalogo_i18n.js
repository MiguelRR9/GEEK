(function () {
    const catalogTranslations = {
        es: {
            'catalog.meta.title': 'Geek | Catálogo de Soluciones Estratégicas',
            'catalog.meta.description': 'Explora el catálogo de servicios de Geek: redes sociales, gestión comercial, procesos, administración y tecnología para impulsar tu negocio.',
            'catalog.meta.ogTitle': 'Geek | Catálogo de Servicios Digitales y Estratégicos',
            'catalog.meta.ogDescription': 'Selecciona las áreas donde necesitas apoyo y solicita una propuesta a medida con Geek.',

            'catalog.title': 'Catálogo de Soluciones Estratégicas',
            'catalog.subtitle': 'Selecciona las áreas donde necesitas apoyo y te contactaremos con una propuesta a medida.',
            'catalog.detail.back': 'Volver al Catálogo',
            'catalog.detail.included': 'Servicios clave incluidos:',
            'catalog.detail.scope': 'Detalles y alcance del servicio',
            'catalog.detail.addQuote': 'Añadir a Cotización',
            'catalog.detail.quickQuote': 'Cotizar por WhatsApp',
            'catalog.moreInfo': 'Más información',

            'catalog.service.social.title': 'Redes Sociales',
            'catalog.service.social.desc': 'Estrategia y gestión de contenido para tus plataformas digitales.',
            'catalog.service.social.alt': 'Imagen de redes sociales',
            'catalog.service.social.hover1': 'Diagnóstico de presencia digital',
            'catalog.service.social.hover2': 'Diseño de piezas para redes',
            'catalog.service.social.hover3': 'Recomendaciones de mejora y medición',
            'catalog.service.commercial.title': 'Gestión Comercial',
            'catalog.service.commercial.desc': 'Optimización de procesos de venta y relación con el cliente.',
            'catalog.service.commercial.alt': 'Imagen de gestión comercial',
            'catalog.service.commercial.hover1': 'Diagnóstico comercial',
            'catalog.service.commercial.hover2': 'Organización de base de clientes',
            'catalog.service.commercial.hover3': 'Estrategias de fidelización',
            'catalog.service.processes.title': 'Gestión de Procesos',
            'catalog.service.processes.desc': 'Definición y mejora de flujos de trabajo internos para eficiencia.',
            'catalog.service.processes.alt': 'Imagen de gestión de procesos',
            'catalog.service.processes.hover1': 'Levantamiento de procesos',
            'catalog.service.processes.hover2': 'Identificación de cuellos de botella',
            'catalog.service.processes.hover3': 'Digitalización de flujos',
            'catalog.service.admin.title': 'Gestión Administrativa',
            'catalog.service.admin.desc': 'Asesoramiento en organización, finanzas y recursos humanos.',
            'catalog.service.admin.alt': 'Imagen de gestión administrativa',
            'catalog.service.admin.hover1': 'Organización documental',
            'catalog.service.admin.hover2': 'Apoyo en inventarios',
            'catalog.service.admin.hover3': 'Plantillas de gestión',
            'catalog.service.tech.title': 'Tecnología',
            'catalog.service.tech.desc': 'Implementación de soluciones digitales y desarrollo web/apps.',
            'catalog.service.tech.alt': 'Imagen de tecnología',
            'catalog.service.tech.hover1': 'Desarrollo web',
            'catalog.service.tech.hover2': 'Formularios y automatizaciones',
            'catalog.service.tech.hover3': 'Herramientas internas',

            'cart.clearButton': 'Vaciar Carrito <i class="fas fa-trash-alt ml-2"></i>',
            'cart.sendButtonShort': '<i class="fab fa-whatsapp mr-2 text-2xl"></i>Cotización Rápida',
            'quick.title': 'Cotizar servicio',
            'quick.subtitle': 'Déjanos tus datos y te contactaremos por WhatsApp.',
            'quick.name': 'Tu nombre completo',
            'quick.phone': 'Tu WhatsApp',
            'quick.message': 'Mensaje adicional (opcional)',
            'quick.cancel': 'Cancelar',
            'quick.send': '<i class="fab fa-whatsapp mr-2"></i>Enviar por WhatsApp',
            'quick.whatsappIntro': 'Hola Geek, quiero cotizar este servicio:',
            'quick.whatsappData': 'Mis datos:'
        },
        en: {
            'catalog.meta.title': 'Geek | Strategic Solutions Catalog',
            'catalog.meta.description': 'Explore Geek’s service catalog: social media, commercial management, processes, administration and technology to grow your business.',
            'catalog.meta.ogTitle': 'Geek | Digital and Strategic Services Catalog',
            'catalog.meta.ogDescription': 'Choose the areas where you need support and request a tailored proposal with Geek.',

            'catalog.title': 'Strategic Solutions Catalog',
            'catalog.subtitle': 'Select the areas where you need support and we will contact you with a tailored proposal.',
            'catalog.detail.back': 'Back to Catalog',
            'catalog.detail.included': 'Key services included:',
            'catalog.detail.scope': 'Service details and scope',
            'catalog.detail.addQuote': 'Add to Quote',
            'catalog.detail.quickQuote': 'Quote via WhatsApp',
            'catalog.moreInfo': 'More information',

            'catalog.service.social.title': 'Social Media',
            'catalog.service.social.desc': 'Content strategy and management for your digital platforms.',
            'catalog.service.social.alt': 'Social media image',
            'catalog.service.social.hover1': 'Digital presence diagnosis',
            'catalog.service.social.hover2': 'Social media creative design',
            'catalog.service.social.hover3': 'Improvement and measurement recommendations',
            'catalog.service.commercial.title': 'Commercial Management',
            'catalog.service.commercial.desc': 'Optimization of sales processes and customer relationships.',
            'catalog.service.commercial.alt': 'Commercial management image',
            'catalog.service.commercial.hover1': 'Commercial diagnosis',
            'catalog.service.commercial.hover2': 'Customer database organization',
            'catalog.service.commercial.hover3': 'Loyalty strategies',
            'catalog.service.processes.title': 'Process Management',
            'catalog.service.processes.desc': 'Definition and improvement of internal workflows for efficiency.',
            'catalog.service.processes.alt': 'Process management image',
            'catalog.service.processes.hover1': 'Process mapping',
            'catalog.service.processes.hover2': 'Bottleneck identification',
            'catalog.service.processes.hover3': 'Workflow digitization',
            'catalog.service.admin.title': 'Administrative Management',
            'catalog.service.admin.desc': 'Advisory support for organization, finance and human resources.',
            'catalog.service.admin.alt': 'Administrative management image',
            'catalog.service.admin.hover1': 'Document organization',
            'catalog.service.admin.hover2': 'Inventory support',
            'catalog.service.admin.hover3': 'Management templates',
            'catalog.service.tech.title': 'Technology',
            'catalog.service.tech.desc': 'Implementation of digital solutions and web/app development.',
            'catalog.service.tech.alt': 'Technology image',
            'catalog.service.tech.hover1': 'Web development',
            'catalog.service.tech.hover2': 'Forms and automations',
            'catalog.service.tech.hover3': 'Internal tools',

            'cart.clearButton': 'Clear Cart <i class="fas fa-trash-alt ml-2"></i>',
            'cart.sendButtonShort': '<i class="fab fa-whatsapp mr-2 text-2xl"></i>Quick Quote',
            'quick.title': 'Quote this service',
            'quick.subtitle': 'Leave your details and we will contact you via WhatsApp.',
            'quick.name': 'Your full name',
            'quick.phone': 'Your WhatsApp number',
            'quick.message': 'Additional message (optional)',
            'quick.cancel': 'Cancel',
            'quick.send': '<i class="fab fa-whatsapp mr-2"></i>Send via WhatsApp',
            'quick.whatsappIntro': 'Hello Geek, I want to quote this service:',
            'quick.whatsappData': 'My details:'
        },
        zh: {
            'catalog.meta.title': 'Geek | 战略解决方案目录',
            'catalog.meta.description': '浏览 Geek 的服务目录：社交媒体、商业管理、流程、行政管理和技术服务，帮助您的业务增长。',
            'catalog.meta.ogTitle': 'Geek | 数字与战略服务目录',
            'catalog.meta.ogDescription': '选择您需要支持的领域，并向 Geek 申请定制方案。',

            'catalog.title': '战略解决方案目录',
            'catalog.subtitle': '选择您需要支持的领域，我们将为您提供定制方案。',
            'catalog.detail.back': '返回目录',
            'catalog.detail.included': '包含的核心服务：',
            'catalog.detail.scope': '服务详情与范围',
            'catalog.detail.addQuote': '加入报价',
            'catalog.detail.quickQuote': '通过 WhatsApp 报价',
            'catalog.moreInfo': '更多信息',

            'catalog.service.social.title': '社交媒体',
            'catalog.service.social.desc': '为您的数字平台制定内容策略并进行内容管理。',
            'catalog.service.social.alt': '社交媒体图片',
            'catalog.service.social.hover1': '数字形象诊断',
            'catalog.service.social.hover2': '社交媒体视觉设计',
            'catalog.service.social.hover3': '优化与数据建议',
            'catalog.service.commercial.title': '商业管理',
            'catalog.service.commercial.desc': '优化销售流程和客户关系管理。',
            'catalog.service.commercial.alt': '商业管理图片',
            'catalog.service.commercial.hover1': '商业诊断',
            'catalog.service.commercial.hover2': '客户数据库整理',
            'catalog.service.commercial.hover3': '客户忠诚策略',
            'catalog.service.processes.title': '流程管理',
            'catalog.service.processes.desc': '定义并改进内部工作流程，提高效率。',
            'catalog.service.processes.alt': '流程管理图片',
            'catalog.service.processes.hover1': '流程梳理',
            'catalog.service.processes.hover2': '瓶颈识别',
            'catalog.service.processes.hover3': '流程数字化',
            'catalog.service.admin.title': '行政管理',
            'catalog.service.admin.desc': '提供组织、财务和人力资源方面的咨询支持。',
            'catalog.service.admin.alt': '行政管理图片',
            'catalog.service.admin.hover1': '文件整理',
            'catalog.service.admin.hover2': '库存支持',
            'catalog.service.admin.hover3': '管理模板',
            'catalog.service.tech.title': '技术服务',
            'catalog.service.tech.desc': '实施数字解决方案，并开发网站和应用。',
            'catalog.service.tech.alt': '技术图片',
            'catalog.service.tech.hover1': '网站开发',
            'catalog.service.tech.hover2': '表单与自动化',
            'catalog.service.tech.hover3': '内部工具',

            'cart.clearButton': '清空购物车 <i class="fas fa-trash-alt ml-2"></i>',
            'cart.sendButtonShort': '<i class="fab fa-whatsapp mr-2 text-2xl"></i>快速报价',
            'quick.title': '咨询此服务报价',
            'quick.subtitle': '留下您的信息，我们将通过 WhatsApp 联系您。',
            'quick.name': '您的全名',
            'quick.phone': '您的 WhatsApp 号码',
            'quick.message': '补充信息（可选）',
            'quick.cancel': '取消',
            'quick.send': '<i class="fab fa-whatsapp mr-2"></i>通过 WhatsApp 发送',
            'quick.whatsappIntro': '你好 Geek，我想咨询这个服务的报价：',
            'quick.whatsappData': '我的信息：'
        }
    };

    const routeToServiceKey = {
        'redes-sociales': 'social',
        'gestion-comercial': 'commercial',
        'gestion-de-procesos': 'processes',
        'gestion-administrativa': 'admin',
        'tecnologia': 'tech'
    };

    const serviceDetails = {
        es: {
            social: {
                title: 'Redes Sociales',
                short: 'Estrategia, planificación y gestión de contenido para fortalecer tu presencia digital.',
                long: 'Diseñamos una estrategia de redes sociales alineada con los objetivos de tu negocio. Definimos pilares de contenido, calendario editorial, estilo visual y mensajes clave para ayudarte a comunicar mejor, atraer clientes y mantener una presencia digital constante.',
                items: ['Diagnóstico de presencia digital', 'Plan de contenido mensual', 'Diseño de piezas para redes', 'Redacción de copys', 'Recomendaciones de mejora y medición']
            },
            commercial: {
                title: 'Gestión Comercial',
                short: 'Organización y mejora del proceso de ventas para captar y fidelizar clientes.',
                long: 'Analizamos tu proceso comercial, tus canales de venta y la forma en que gestionas clientes. A partir de ello proponemos acciones prácticas para mejorar seguimiento, conversión, fidelización y control comercial.',
                items: ['Diagnóstico comercial', 'Organización de base de clientes', 'Diseño de flujo de ventas', 'Estrategias de fidelización', 'Recomendaciones de CRM']
            },
            processes: {
                title: 'Gestión de Procesos',
                short: 'Mejora de flujos de trabajo internos para reducir desorden, tiempos y tareas manuales.',
                long: 'Mapeamos los procesos clave de tu negocio para detectar cuellos de botella, tareas repetitivas y oportunidades de digitalización. El objetivo es que tu equipo trabaje con más orden, claridad y eficiencia.',
                items: ['Levantamiento de procesos', 'Identificación de cuellos de botella', 'Propuesta de mejora', 'Digitalización de flujos', 'Indicadores básicos de control']
            },
            admin: {
                title: 'Gestión Administrativa',
                short: 'Apoyo para ordenar documentos, reportes, inventarios y controles internos.',
                long: 'Te ayudamos a estructurar mejor la gestión administrativa de tu negocio mediante herramientas simples, reportes claros y controles internos que faciliten la toma de decisiones.',
                items: ['Organización documental', 'Control de reportes internos', 'Apoyo en inventarios', 'Plantillas de gestión', 'Mejora de seguimiento administrativo']
            },
            tech: {
                title: 'Tecnología',
                short: 'Soluciones digitales, desarrollo web y herramientas para mejorar la operación del negocio.',
                long: 'Implementamos soluciones digitales enfocadas en utilidad real: sitios web, automatizaciones simples, formularios, herramientas internas y mejoras tecnológicas que ayuden a tu negocio a trabajar mejor.',
                items: ['Desarrollo web', 'Landing pages', 'Formularios y automatizaciones', 'Herramientas internas', 'Optimización digital']
            }
        },
        en: {
            social: {
                title: 'Social Media',
                short: 'Strategy, planning and content management to strengthen your digital presence.',
                long: 'We design a social media strategy aligned with your business goals. We define content pillars, an editorial calendar, visual style and key messages to help you communicate better, attract clients and maintain a consistent digital presence.',
                items: ['Digital presence diagnosis', 'Monthly content plan', 'Social media creative design', 'Copywriting', 'Improvement and measurement recommendations']
            },
            commercial: {
                title: 'Commercial Management',
                short: 'Sales process organization and improvement to attract and retain customers.',
                long: 'We analyze your commercial process, sales channels and customer management approach. From there, we propose practical actions to improve follow-up, conversion, loyalty and commercial control.',
                items: ['Commercial diagnosis', 'Customer database organization', 'Sales flow design', 'Loyalty strategies', 'CRM recommendations']
            },
            processes: {
                title: 'Process Management',
                short: 'Workflow improvement to reduce disorder, delays and manual tasks.',
                long: 'We map your key business processes to detect bottlenecks, repetitive tasks and opportunities for digitization. The goal is to help your team work with more order, clarity and efficiency.',
                items: ['Process mapping', 'Bottleneck identification', 'Improvement proposal', 'Workflow digitization', 'Basic control indicators']
            },
            admin: {
                title: 'Administrative Management',
                short: 'Support to organize documents, reports, inventory and internal controls.',
                long: 'We help you structure your business administration through simple tools, clear reports and internal controls that support better decision-making.',
                items: ['Document organization', 'Internal report control', 'Inventory support', 'Management templates', 'Administrative follow-up improvement']
            },
            tech: {
                title: 'Technology',
                short: 'Digital solutions, web development and tools to improve business operations.',
                long: 'We implement digital solutions focused on real usefulness: websites, simple automations, forms, internal tools and technology improvements that help your business work better.',
                items: ['Web development', 'Landing pages', 'Forms and automations', 'Internal tools', 'Digital optimization']
            }
        },
        zh: {
            social: {
                title: '社交媒体',
                short: '通过策略、规划和内容管理强化您的数字形象。',
                long: '我们根据您的业务目标制定社交媒体策略，包括内容支柱、发布日历、视觉风格和关键信息，帮助您更好地沟通、吸引客户并保持稳定的线上曝光。',
                items: ['数字形象诊断', '月度内容计划', '社交媒体视觉设计', '文案撰写', '优化与数据建议']
            },
            commercial: {
                title: '商业管理',
                short: '优化销售流程，帮助吸引并留住客户。',
                long: '我们分析您的商业流程、销售渠道和客户管理方式，并提出实用行动，帮助提升跟进、转化、客户忠诚度和销售管理。',
                items: ['商业诊断', '客户数据库整理', '销售流程设计', '客户忠诚策略', 'CRM 建议']
            },
            processes: {
                title: '流程管理',
                short: '优化工作流程，减少混乱、延误和手动任务。',
                long: '我们梳理企业关键流程，识别瓶颈、重复任务和数字化机会，使团队工作更有秩序、更清晰、更高效。',
                items: ['流程梳理', '瓶颈识别', '改进方案', '流程数字化', '基础管理指标']
            },
            admin: {
                title: '行政管理',
                short: '协助整理文件、报表、库存和内部控制。',
                long: '我们通过简单工具、清晰报表和内部控制，帮助您更好地组织企业行政管理，并支持更有效的决策。',
                items: ['文件整理', '内部报表控制', '库存支持', '管理模板', '行政跟进优化']
            },
            tech: {
                title: '技术服务',
                short: '通过数字解决方案、网站开发和工具改善企业运营。',
                long: '我们实施注重实际价值的数字解决方案，包括网站、简单自动化、表单、内部工具和技术优化，帮助企业更高效地运作。',
                items: ['网站开发', '落地页', '表单与自动化', '内部工具', '数字化优化']
            }
        }
    };

    function mergeTranslations() {
        if (!window.GeekI18n || !window.GeekI18n.translations) return;
        Object.keys(catalogTranslations).forEach((lang) => {
            window.GeekI18n.translations[lang] = Object.assign(
                window.GeekI18n.translations[lang] || {},
                catalogTranslations[lang]
            );
        });
    }

    function t(key, fallback = '') {
        return window.GeekI18n && typeof window.GeekI18n.t === 'function'
            ? window.GeekI18n.t(key, fallback)
            : fallback || key;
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

    function applyCatalogSeo() {
        document.title = t('catalog.meta.title', 'Geek | Catálogo de Soluciones Estratégicas');
        setMetaByName('description', t('catalog.meta.description'));
        setMetaByProperty('og:title', t('catalog.meta.ogTitle'));
        setMetaByProperty('og:description', t('catalog.meta.ogDescription'));
        setMetaByProperty('og:url', 'https://geek.bo/catalogo.html');
        setMetaByName('twitter:title', t('catalog.meta.ogTitle'));
        setMetaByName('twitter:description', t('catalog.meta.ogDescription'));
    }

    function getLanguage() {
        return window.GeekI18n && typeof window.GeekI18n.getLanguage === 'function'
            ? window.GeekI18n.getLanguage()
            : 'es';
    }

    function getServiceKeyByRoute(serviceId) {
        return routeToServiceKey[serviceId] || serviceId;
    }

    function getServiceTranslation(serviceId, fallbackService = {}) {
        const key = getServiceKeyByRoute(serviceId);
        const lang = getLanguage();
        const data = (serviceDetails[lang] && serviceDetails[lang][key]) || serviceDetails.es[key] || {};
        return {
            id: serviceId,
            key,
            titleKey: `catalog.service.${key}.title`,
            nombre: data.title || fallbackService.nombre || '',
            descripcion_corta: data.short || fallbackService.descripcion_corta || '',
            descripcion_larga: data.long || fallbackService.descripcion_larga || '',
            servicios_ofrecidos: data.items || fallbackService.servicios_ofrecidos || [],
            ruta_imagen: fallbackService.ruta_imagen || '',
            nombreOriginal: fallbackService.nombre || data.title || ''
        };
    }

    function refreshCatalogI18n() {
        mergeTranslations();
        applyCatalogSeo();
    }

    mergeTranslations();

    window.GeekCatalogI18n = {
        t,
        routeToServiceKey,
        serviceDetails,
        getServiceKeyByRoute,
        getServiceTranslation,
        applyCatalogSeo,
        refreshCatalogI18n
    };

    document.addEventListener('DOMContentLoaded', refreshCatalogI18n);
    document.addEventListener('geek:languageChanged', refreshCatalogI18n);
})();
