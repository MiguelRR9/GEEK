const CATALOGO_CONTAINER = document.getElementById('catalogo-container');
const DETAIL_CONTAINER = document.getElementById('service-detail-container');

let allServicesData = [];
let currentDetailServiceId = null;

function t(key, fallback = '') {
    return window.GeekI18n && typeof window.GeekI18n.t === 'function'
        ? window.GeekI18n.t(key, fallback)
        : fallback;
}

function getLocalizedService(serviceId, fallbackService) {
    if (window.GeekCatalogI18n && typeof window.GeekCatalogI18n.getServiceTranslation === 'function') {
        return window.GeekCatalogI18n.getServiceTranslation(serviceId, fallbackService);
    }
    return {
        id: serviceId,
        key: serviceId,
        titleKey: '',
        nombre: fallbackService.nombre,
        descripcion_corta: fallbackService.descripcion_corta,
        descripcion_larga: fallbackService.descripcion_larga,
        servicios_ofrecidos: fallbackService.servicios_ofrecidos || [],
        ruta_imagen: fallbackService.ruta_imagen,
        nombreOriginal: fallbackService.nombre
    };
}

function loadServiceDataAndSetupRouter() {
    fetch('servicios.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error al cargar servicios.json: ${response.statusText}`);
            }
            return response.json();
        })
        .then(data => {
            allServicesData = data;
            handleRoute();
            window.addEventListener('hashchange', handleRoute);
            if (window.refreshUICart) window.refreshUICart();
        })
        .catch(error => {
            console.warn('No se pudo cargar servicios.json. El catálogo principal seguirá funcionando.', error);
            window.addEventListener('hashchange', handleRoute);
            showCatalog();
        });
}

function handleRoute() {
    if (window.hideQuickQuoteModal) window.hideQuickQuoteModal();

    const hash = window.location.hash;

    if (hash.startsWith('#/servicios/')) {
        const serviceId = hash.substring('#/servicios/'.length);
        renderDetailPage(serviceId);
    } else {
        showCatalog();
    }
}

function renderDetailPage(serviceId) {
    currentDetailServiceId = serviceId;
    const service = allServicesData.find(s => s.id === serviceId);

    if (!service) {
        showCatalog();
        return;
    }

    const localized = getLocalizedService(serviceId, service);
    const imageSrc = localized.ruta_imagen || service.ruta_imagen;
    const canonicalName = localized.nombreOriginal || service.nombre || localized.nombre;
    const serviceKey = localized.titleKey || '';

    document.title = `Geek | ${localized.nombre}`;

    const servicesList = (localized.servicios_ofrecidos || []).map(item => `
        <li class="flex items-start mb-2">
            <i class="fas fa-check-circle text-xl mr-3 text-theme-color dark:text-mint-300 mt-1 flex-shrink-0"></i>
            <p class="text-lg text-dark-text-geek">${item}</p>
        </li>
    `).join('');

    if (DETAIL_CONTAINER) {
        DETAIL_CONTAINER.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                <a href="#/" class="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-theme-color dark:text-gray-400 dark:hover:text-mint-300 mb-8 inicio-fade-up" style="animation-delay:0s">
                    <i class="fas fa-arrow-left mr-1"></i> ${t('catalog.detail.back', 'Volver al Catálogo')}
                </a>

                <div class="p-0">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 border-b pb-10 mb-10 border-gray-200 dark:border-gray-700">
                        <div class="inicio-fade-left" style="animation-delay:0.1s">
                            <img src="${imageSrc}" alt="${localized.nombre}" class="rounded-xl shadow-lg w-full h-auto object-cover">
                        </div>

                        <div class="inicio-fade-up" style="animation-delay:0.2s">
                            <h1 class="text-4xl md:text-5xl font-extrabold text-theme-color mb-3">${localized.nombre}</h1>
                            <p class="text-xl text-dark-text-geek mb-6">${localized.descripcion_corta}</p>

                            <h2 class="text-2xl font-bold text-dark-text-geek mb-4">${t('catalog.detail.included', 'Servicios clave incluidos:')}</h2>
                            <ul class="list-none space-y-2">
                                ${servicesList}
                            </ul>

                            <div class="mt-8 space-y-4 inicio-fade-up" style="animation-delay:0.35s">
                                <button
                                    id="add-to-cart-detail-btn"
                                    class="add-to-cart py-3 px-8 rounded-xl shadow-lg w-full block font-semibold text-lg btn-theme-color"
                                    data-service-name="${canonicalName}"
                                    data-service-key="${serviceKey}"
                                    data-service-image="${imageSrc}"
                                >
                                    ${t('catalog.detail.addQuote', 'Añadir a Cotización')} <i class="fas fa-cart-plus ml-2"></i>
                                </button>

                                <button
                                    id="quick-quote-service-btn"
                                    class="py-3 px-8 rounded-xl shadow-lg w-full block font-semibold text-lg btn-whatsapp-geek text-white"
                                    data-service-name="${localized.nombre}"
                                    data-service-key="${serviceKey}"
                                >
                                    <i class="fab fa-whatsapp mr-2 text-xl"></i> ${t('catalog.detail.quickQuote', 'Cotizar por WhatsApp')}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="max-w-4xl mx-auto inicio-fade-up" style="animation-delay:0.45s">
                        <h2 class="text-3xl font-extrabold text-center text-theme-color mb-6">
                            ${t('catalog.detail.scope', 'Detalles y alcance del servicio')}
                        </h2>
                        <p class="text-lg leading-relaxed text-dark-text-geek">
                            ${localized.descripcion_larga}
                        </p>
                    </div>
                </div>
            </div>
        `;
    }

    if (window.setupQuickQuoteButton) window.setupQuickQuoteButton(localized.nombre);

    if (CATALOGO_CONTAINER) CATALOGO_CONTAINER.classList.add('hidden');
    if (DETAIL_CONTAINER) DETAIL_CONTAINER.classList.remove('hidden');
    window.scrollTo(0, 0);

    if (window.refreshUICart) window.refreshUICart();
}

function showCatalog() {
    currentDetailServiceId = null;

    if (window.GeekCatalogI18n && typeof window.GeekCatalogI18n.applyCatalogSeo === 'function') {
        window.GeekCatalogI18n.applyCatalogSeo();
    } else {
        document.title = 'Geek | Catálogo de Soluciones Estratégicas';
    }

    if (CATALOGO_CONTAINER) CATALOGO_CONTAINER.classList.remove('hidden');
    if (DETAIL_CONTAINER) DETAIL_CONTAINER.classList.add('hidden');

    if (window.refreshUICart) window.refreshUICart();
}

document.addEventListener('geek:languageChanged', () => {
    if (currentDetailServiceId) {
        renderDetailPage(currentDetailServiceId);
    } else {
        showCatalog();
    }
});

document.addEventListener('DOMContentLoaded', loadServiceDataAndSetupRouter);
