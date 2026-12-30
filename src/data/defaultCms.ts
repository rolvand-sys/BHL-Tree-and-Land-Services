import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const BHL_GOOGLE_PROFILE_URL = 'https://share.google/V9gqn3dZ2DqUb4ghV';
export const BHL_FACEBOOK_URL = 'https://www.facebook.com/BHLtreeandlandservices/';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '6.0.0',
  updatedAt: '2026-12-30T17:00:00.000Z',
  theme: {
    primaryColor: '#1E7A20',
    primaryDarkColor: '#145616',
    accentColor: '#59B332',
    lightGreenColor: '#D4B48C',
    darkSurfaceColor: '#18130E',
    darkCardColor: '#241C14',
  },
  business: {
    businessName: 'BHL Tree and Land Services, LLC',
    shortName: 'BHL Tree & Land',
    brandMonogram: 'BHL',
    ownerName: 'Wonzell Scarborough',
    assistantName: 'Eliza',
    primaryKeyword: {
      en: 'Tree Care. Land Clearing. Done Right.',
      es: 'Árboles y Terrenos Bien Hechos.',
    },
    cityState: '326 Krefeld Rd NW, Palm Bay, FL 32907',
    serviceArea:
      'Palm Bay, Melbourne, West Melbourne, Malabar, Grant-Valkaria, Rockledge, Cocoa, Titusville, Brevard County & Indian River County, FL',
    serviceCities: [
      'Palm Bay',
      'Melbourne',
      'West Melbourne',
      'Malabar',
      'Grant-Valkaria',
      'Satellite Beach',
      'Indialantic',
      'Rockledge',
      'Cocoa',
      'Viera',
      'Brevard County',
      'Indian River County',
    ],
    phone: '(321) 222-6786',
    phoneHref: 'tel:+13212226786',
    email: '',
    operatingHours: {
      en: 'Mon–Fri · 7:00 AM – 6:00 PM',
      es: 'Lun–Vie · 7:00 AM – 6:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 100,
    googleRatingLabel: {
      en: 'Veteran-Owned · 100+ Google Reviews',
      es: 'Veteran-Owned · 100+ Reseñas en Google',
    },
    logoUrl: '/assets/bhl/logo.jpg',
    heroImageUrl: '/assets/bhl/02.jpg',
    assistantAvatarUrl: '/assets/bhl/eliza-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 350,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential yard, tree trimming & debris cleanup',
        subtitleEs: 'Patio residencial, poda y retiro de ramas',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Multiple trees, brush clearing & lot leveling',
        subtitleEs: 'Varios árboles, maleza y nivelación',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full lot clearing, excavation & site preparation',
        subtitleEs: 'Despeje completo, excavación y preparación',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Large property clearing, grading & hauling',
        subtitleEs: 'Terreno amplio, nivelación y acarreo',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Commercial & acreage clearing · 12% volume savings',
        subtitleEs: 'Grandes lotes · 12% de ahorro por volumen',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Trimming & Yard Prep',
        labelEs: 'Poda Ligera y Preparación',
        descriptionEn: 'Canopy lifting, shrub removal, light brush & clean-up.',
        descriptionEs: 'Levantamiento de copa, arbustos, maleza ligera y limpieza.',
        fixedRates: {
          '0.25': [450, 750],
          '0.50': [850, 1300],
          '1.00': [1400, 1950],
          '2.00': [2500, 3400],
        },
        perAcreRange: [1200, 1650],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Tree Removal & Lot Clearing',
        labelEs: 'Tala y Despeje de Lote',
        descriptionEn: 'Hazardous tree removal, palm/oak pruning & moderate brush.',
        descriptionEs: 'Tala segura, poda de robles/palmas y maleza media.',
        fixedRates: {
          '0.25': [850, 1450],
          '0.50': [1450, 2100],
          '1.00': [2100, 2950],
          '2.00': [3800, 5100],
        },
        perAcreRange: [1750, 2400],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Clearing & Excavation',
        labelEs: 'Despeje Pesado y Excavación',
        descriptionEn: 'Dense overgrown lots, large removals, grading & full haul-off.',
        descriptionEs: 'Lotes densos, árboles grandes, nivelación y acarreo.',
        fixedRates: {
          '0.25': [1400, 2150],
          '0.50': [2150, 3100],
          '1.00': [3000, 4200],
          '2.00': [5400, 7200],
        },
        perAcreRange: [2450, 3300],
      },
    ],
    addons: [
      {
        id: 'stump-grinding',
        icon: 'disc',
        price: 300,
        labelEn: 'Stump Grinding & Removal',
        labelEs: 'Destoconado y Retiro de Tocones',
        descriptionEn: 'Below-grade stump grinding for clean lawns, driveways & sod.',
        descriptionEs: 'Triturado de tocones bajo nivel listo para césped o obra.',
      },
      {
        id: 'land-grading-sod',
        icon: 'shovel',
        price: 650,
        labelEn: 'Grading & Sod Prep',
        labelEs: 'Nivelación y Preparación de Césped',
        descriptionEn: 'Yard leveling, topsoil/fill dirt prep & sod installation readiness.',
        descriptionEs: 'Nivelación del terreno, tierra de relleno y preparación de grama.',
      },
      {
        id: 'gravel-soil-delivery',
        icon: 'truck',
        price: 450,
        labelEn: 'Soil, Sand, Gravel & Rock Delivery',
        labelEs: 'Entrega de Tierra, Arena y Grava',
        descriptionEn: 'Bulk fill dirt, topsoil, sand, rock & gravel delivered on site.',
        descriptionEs: 'Acarreo de tierra, arena, grava y piedra directamente a tu lote.',
      },
      {
        id: 'fence-install-repair',
        icon: 'wrench',
        price: 750,
        labelEn: 'Fence Installation & Repair',
        labelEs: 'Instalación y Reparación de Cercas',
        descriptionEn: 'Wood, vinyl, aluminum, steel, chain link & iron fencing services.',
        descriptionEs: 'Cercas de madera, vinilo, aluminio, acero, malla y hierro.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Veteran-Owned · Est. 2008 · Palm Bay & Brevard County, FL',
        es: 'Veteran-Owned · Desde 2008 · Palm Bay y Brevard County, FL',
      },
      licensedLabel: {
        en: 'Veteran-Owned Tree & Land Services · Palm Bay, FL',
        es: 'Veteran-Owned · Árboles y Terrenos · Palm Bay, FL',
      },
      spanishBadge: {
        en: 'Est. 2008 · Free Estimates',
        es: 'Est. 2008 · Estimados Gratis',
      },
      subheadline: {
        en: 'Integrity-driven, veteran-owned tree care and land services serving Palm Bay, Melbourne, and all of Brevard County. From safe tree removal, pruning, and stump grinding to lot clearing, grading, sod installation, and fencing—backed by 100+ Google Reviews.',
        es: 'Empresa liderada por veteranos con enfoque en integridad y calidad para Palm Bay, Melbourne y Brevard County. Tala y poda de árboles, destoconado, limpieza de lotes, nivelación, instalación de césped y cercas—con más de 100 reseñas en Google.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Residential & commercial projects. Tell Wonzell & the BHL crew about your property for honest, fast pricing.',
        es: 'Proyectos residenciales y comerciales. Cuéntanos sobre tu propiedad para recibir un presupuesto claro y rápido.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Always Free Estimates',
        es: 'Estimador Transparente · Presupuesto Gratis',
      },
      title: {
        en: 'Instant Tree & Land Clearing Estimator',
        es: 'Calcula Tu Proyecto al Instante',
      },
      subtitle: {
        en: 'Enter any property size, pick the service scope, and add stump grinding, grading & sod prep, soil/gravel delivery, or fence work. 12% volume savings apply at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige el alcance y agrega destoconado, nivelación/césped, entrega de tierra/grava o cercas. 12% de ahorro desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '12% Volume Discount Applied (5+ Acres)',
        es: '12% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures include crew mobilization. Final pricing is confirmed free on site based on tree height, roofline proximity, access width, and disposal scope.',
        es: 'Los montos son estimados preliminares. El precio final se confirma gratis en sitio según altura de árboles, cercanía a techos, accesos y retiro de escombros.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Free Quote',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your property specs directly to BHL Tree and Land Services, LLC.',
        es: 'Envía los detalles de tu propiedad a BHL Tree and Land Services, LLC.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Free On-Site Quotes',
        es: 'Agenda en Vivo · Evaluaciones Gratis',
      },
      title: {
        en: 'Schedule Your Free Consultation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick an open weekday window so Wonzell Scarborough and the BHL crew can inspect your trees or lot and deliver a clear, honest estimate.',
        es: 'Elige un horario hábil disponible para que Wonzell Scarborough y el equipo de BHL evalúen tu terreno y te entreguen un presupuesto claro.',
      },
    },
    services: {
      kicker: {
        en: 'Veteran-Owned · Residential & Commercial · Est. 2008',
        es: 'Veteran-Owned · Residencial y Comercial · Est. 2008',
      },
      title: {
        en: 'Complete Tree Care & Land Services',
        es: 'Servicios Integrales de Árboles y Terrenos',
      },
      subtitle: {
        en: 'Custom solutions tailored to Palm Bay, Melbourne, and Brevard County homeowners and businesses—executed with quality workmanship, safety, and spotless cleanup.',
        es: 'Soluciones a medida para propietarios y empresas en Palm Bay, Melbourne y Brevard County, con calidad, seguridad y limpieza total.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Published Project Photos · 10 Verified Shots',
        es: 'Trabajos Reales Publicados · 10 Fotos Verificadas',
      },
      title: {
        en: 'Real Work Across Palm Bay & Brevard County',
        es: 'Proyectos Reales en Palm Bay y Brevard County',
      },
      subtitle: {
        en: 'Authentic before-and-after jobsite photography published by BHL Tree and Land Services, LLC—featuring live oak pruning, safe trunk removals, lot grading, skid-steer prep, and finished sod installations.',
        es: 'Fotografía real publicada por BHL Tree and Land Services, LLC: poda de robles, tala segura cerca de techos, nivelación con maquinaria y patios terminados con césped nuevo.',
      },
    },
    reviews: {
      kicker: {
        en: 'Veteran-Owned · 100+ Google Reviews · Clean BBB Record',
        es: 'Veteran-Owned · 100+ Reseñas en Google · BBB Sin Quejas',
      },
      title: {
        en: 'Trusted Across Brevard County Since 2008',
        es: 'Respaldados por Brevard County Desde 2008',
      },
      subtitle: {
        en: 'Read verified homeowner and business reviews directly on our Google Business Profile and connect with us on Facebook.',
        es: 'Consulta las reseñas verificadas de nuestros clientes directamente en nuestro perfil de Google Business y Facebook.',
      },
      leaveReviewNote: {
        en: 'Read & Leave Verified Reviews on Google & Facebook',
        es: 'Lee o Deja Tu Reseña en Google y Facebook',
      },
    },
    faq: {
      kicker: {
        en: 'Straight Answers · Free Estimates Always',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Clear answers about tree removal, stump grinding, lot clearing, grading, sod, fencing, and our Palm Bay & Brevard County coverage.',
        es: 'Respuestas claras sobre tala de árboles, destoconado, limpieza de lotes, nivelación, césped, cercas y cobertura.',
      },
    },
    footer: {
      tagline: {
        en: 'Veteran-owned, integrity-driven tree care, stump grinding, lot clearing, land grading, sod installation, soil/gravel delivery & fencing across Palm Bay, Melbourne, and Brevard County since 2008.',
        es: 'Empresa veteran-owned comprometida con la integridad: tala y poda de árboles, destoconado, limpieza de lotes, nivelación, césped, entrega de materiales y cercas en Palm Bay, Melbourne y Brevard County desde 2008.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Eliza with BHL Tree and Land Services, LLC. Ask me about tree removal, trimming, stump grinding, lot clearing, grading, sod, or fencing—or book your free estimate!',
      welcomeEs:
        '¡Hola! Soy Eliza de BHL Tree and Land Services, LLC. Pregúntame sobre tala o poda de árboles, destoconado, limpieza de lotes, nivelación, césped o cercas—¡o agenda tu estimado gratis!',
      extraInstructions:
        'BHL Tree and Land Services, LLC (B H L Tree & Land Services LLC) is a Veteran-Owned, integrity-driven company founded in 2008 (active Florida LLC registered January 2, 2018), owned and led by CEO Wonzell L. Scarborough. Base address: 326 Krefeld Rd NW, Palm Bay, FL 32907. Primary phone (Facebook): (321) 222-6786. Alternate business phone (BBB): (321) 720-4905. Service Area: Palm Bay, Melbourne, West Melbourne, Malabar, Grant-Valkaria, Satellite Beach, Indialantic, Rockledge, Cocoa, Viera, Brevard County, and Indian River County, FL. Social Proof: 100+ Google Reviews (cited on official Facebook profile), 5.0-star local directory rating, and clean BBB profile with 0 consumer complaints in the last 3 years. Core Services: (1) Tree Removal & Hazardous Dismantling, (2) Tree Trimming, Pruning & Canopy Care, (3) Stump Grinding & Root Removal, (4) Lot Clearing, Land Leveling, Grading & Excavation, (5) Sod Installation, Landscape Design & Soil/Sand/Gravel/Rock Delivery, (6) Fence Installation & Repair (wood, vinyl, aluminum, steel, chain link, iron, barbed wire). Payment methods noted on HomeGuide include Check (confirm payment options on call). Verified Profiles: Google Business (https://share.google/V9gqn3dZ2DqUb4ghV) and Facebook (https://www.facebook.com/BHLtreeandlandservices/). IMPORTANT: NEVER mention or link to any old/existing external website URL.',
    },
  },
  services: [
    {
      id: 'tree-removal',
      number: '01',
      icon: 'trees',
      titleEn: 'Tree Removal & Hazardous Dismantling',
      titleEs: 'Tala y Remoción Segura de Árboles',
      summaryEn:
        'Safe sectional removal of dead, storm-damaged, leaning, or unwanted oaks and pines—including tight residential setups close to rooflines, driveways, and fences.',
      summaryEs:
        'Remoción segura por secciones de árboles muertos, dañados o peligrosos, incluso en espacios reducidos junto a techos, entradas y cercas.',
      highlightsEn: [
        'Precision sectional cutting near homes & garages',
        'Complete limb, log & debris hauling off-site',
        'Safe setup with cones & property protection',
      ],
      highlightsEs: [
        'Cortes por secciones junto a casas y garajes',
        'Acarreo completo de ramas, troncos y escombros',
        'Protección del área de trabajo y limpieza final',
      ],
    },
    {
      id: 'tree-trimming',
      number: '02',
      icon: 'shield',
      titleEn: 'Tree Trimming, Pruning & Shrub Care',
      titleEs: 'Poda de Árboles y Arbustos',
      summaryEn:
        'Professional live oak crown lifting, canopy thinning, deadwood removal, and shrub trimming to improve sunlight, curb appeal, storm resilience, and tree health.',
      summaryEs:
        'Levantamiento de copa, aclareo de follaje, poda de ramas secas y mantenimiento de arbustos para mayor luz, estética y resistencia a tormentas.',
      highlightsEn: [
        'Hurricane-prep canopy clearing over roofs',
        'Healthy oak & palm shaping with clean cuts',
        'Full hedge & shrub trimming and removal',
      ],
      highlightsEs: [
        'Preparación preventiva contra huracanes y vientos',
        'Poda técnica de robles y palmas',
        'Poda o retiro de arbustos y setos',
      ],
    },
    {
      id: 'stump-grinding',
      number: '03',
      icon: 'disc',
      titleEn: 'Stump Grinding & Root Removal',
      titleEs: 'Destoconado y Retiro de Tocones',
      summaryEn:
        'Clean, below-grade stump grinding and surface root cleanup to eliminate trip hazards, pests, and obstacles—leaving yards ready for fresh sod, fencing, or landscaping.',
      summaryEs:
        'Triturado de tocones bajo nivel y limpieza de raíces para eliminar riesgos, plagas y obstáculos, dejando el terreno listo para césped o cercas.',
      highlightsEn: [
        'Smooth below-surface grinding finish',
        'Eliminates mower obstacles & termite nesting',
        'Backfilled and leveled cleanly on completion',
      ],
      highlightsEs: [
        'Acabado uniforme bajo el nivel del suelo',
        'Elimina obstáculos al cortar grama y plagas',
        'Relleno y nivelación limpia al terminar',
      ],
    },
    {
      id: 'lot-clearing-grading',
      number: '04',
      icon: 'shovel',
      titleEn: 'Lot Clearing, Grading & Excavation',
      titleEs: 'Limpieza de Lotes, Nivelación y Excavación',
      summaryEn:
        'Heavy-duty lot clearing, bush hog mowing, land leveling, drainage grading, and excavation backed by compact loader equipment for residential and commercial sites.',
      summaryEs:
        'Limpieza integral de terrenos, desbroce, nivelación para drenaje y excavación con maquinaria compacta para proyectos residenciales y comerciales.',
      highlightsEn: [
        'Overgrown lot clearing & debris haul-off',
        'Precise yard leveling & drainage grading',
        'Site preparation for builds, pads & lawns',
      ],
      highlightsEs: [
        'Despeje de lotes con maleza y acarreo',
        'Nivelación precisa y corrección de drenajes',
        'Preparación de terreno para construcción o grama',
      ],
    },
    {
      id: 'sod-materials',
      number: '05',
      icon: 'layers',
      titleEn: 'Sod Installation & Bulk Material Delivery',
      titleEs: 'Instalación de Césped y Entrega de Materiales',
      summaryEn:
        'Full lawn transformations from bare graded earth to lush green sod, plus dependable delivery of topsoil, fill dirt, sand, gravel, and decorative rock.',
      summaryEs:
        'Transformación completa de jardines desde tierra nivelada hasta césped verde instalado, más entrega de tierra negra, relleno, arena, grava y piedra.',
      highlightsEn: [
        'Fresh Florida sod laid over graded soil',
        'Topsoil, sand, fill dirt, gravel & rock delivery',
        'Custom landscape design & curb appeal upgrades',
      ],
      highlightsEs: [
        'Césped fresco instalado sobre terreno nivelado',
        'Entrega de tierra, arena, relleno, grava y piedra',
        'Mejoras de paisajismo y fachada residencial',
      ],
    },
    {
      id: 'fencing-services',
      number: '06',
      icon: 'wrench',
      titleEn: 'Fence Installation & Repair',
      titleEs: 'Instalación y Reparación de Cercas',
      summaryEn:
        'Complete fencing solutions for Florida properties—working with wood, vinyl, aluminum, steel, chain link, iron, and barbed wire for privacy, security, and clean boundaries.',
      summaryEs:
        'Soluciones completas de cercado en Florida: madera, vinilo, aluminio, acero, malla ciclónica, hierro y alambre para privacidad y seguridad.',
      highlightsEn: [
        'Wood, vinyl, aluminum, steel & chain link',
        'Storm-damage repairs & new installations',
        'Clean fence-line clearing before installation',
      ],
      highlightsEs: [
        'Madera, vinilo, aluminio, acero y malla',
        'Reparación por tormentas e instalación nueva',
        'Despeje previo del lindero antes de cercar',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'bhl-completed-front-yard',
      url: '/assets/bhl/02.jpg',
      titleEn: 'Completed Front Yard Sod & Oak Canopy Care',
      titleEs: 'Patio Terminado con Césped Nuevo y Poda de Roble',
      locationEn: 'Palm Bay, FL',
      locationEs: 'Palm Bay, FL',
      captionEn:
        'Finished transformation featuring freshly installed green sod, clean driveway edging, and a professionally thinned mature oak tree under clear Florida skies.',
      captionEs:
        'Transformación terminada con césped fresco recién instalado, bordes limpios y un roble maduro podado bajo el cielo de Florida.',
    },
    {
      id: 'bhl-soil-grading-before',
      url: '/assets/bhl/01.jpg',
      titleEn: 'Before: Front Yard Soil Prep & Grading',
      titleEs: 'Antes: Preparación y Nivelación del Terreno',
      locationEn: 'Palm Bay, FL',
      locationEs: 'Palm Bay, FL',
      captionEn:
        'Raw fill dirt and soil staged across the front yard during leveling prior to final grading and sod installation.',
      captionEs:
        'Distribución inicial de tierra y nivelación del patio frontal previa a la instalación de césped nuevo.',
    },
    {
      id: 'bhl-oak-trim-trailer',
      url: '/assets/bhl/03.jpg',
      titleEn: 'Canopy Trimming & Dump Trailer Crew Setup',
      titleEs: 'Poda de Copa y Remolque de Acarreo',
      locationEn: 'Brevard County, FL',
      locationEs: 'Brevard County, FL',
      captionEn:
        'BHL crew staged along a residential street with safety cones and heavy dump trailer hauling limbs cleanly from a large live oak trim.',
      captionEs:
        'Equipo de BHL con conos de seguridad y remolque volquete retirando ramas tras la poda de un gran roble.',
    },
    {
      id: 'bhl-live-oak-lift',
      url: '/assets/bhl/04.jpg',
      titleEn: 'Live Oak Crown Lifting & Debris Cleanup',
      titleEs: 'Levantamiento de Copa y Limpieza de Ramas',
      locationEn: 'Palm Bay / Melbourne Area',
      locationEs: 'Área de Palm Bay / Melbourne',
      captionEn:
        'Selective crown raising opens sunlight to the lawn and protects the roofline while keeping the oak healthy and balanced.',
      captionEs:
        'Aclareo y levantamiento selectivo de ramas para dar luz al jardín y proteger el techo manteniendo el árbol sano.',
    },
    {
      id: 'bhl-roofline-removal',
      url: '/assets/bhl/05.jpg',
      titleEn: 'Precision Sectional Trunk Removal Near Home',
      titleEs: 'Tala por Secciones Cerca de la Vivienda',
      locationEn: 'Palm Bay, FL',
      locationEs: 'Palm Bay, FL',
      captionEn:
        'Careful top-down dismantling of heavy limbs and trunk right beside a residential roof and hedges with zero property damage.',
      captionEs:
        'Desmonte controlado de ramas gruesas y tronco junto al techo y arbustos sin ocasionar daños a la propiedad.',
    },
    {
      id: 'bhl-sod-side-angle',
      url: '/assets/bhl/06.jpg',
      titleEn: 'Finished Sod Installation — Driveway View',
      titleEs: 'Césped Instalado — Vista Lateral',
      locationEn: 'Palm Bay, FL',
      locationEs: 'Palm Bay, FL',
      captionEn:
        'Crisp edges along the concrete driveway and sidewalk with fresh, even turf laid beneath a cleanly shaped shade tree.',
      captionEs:
        'Bordes definidos junto a la entrada y acera con césped parejo instalado bajo el árbol de sombra.',
    },
    {
      id: 'bhl-curb-appeal-after',
      url: '/assets/bhl/07.jpg',
      titleEn: 'After: Curb Appeal & Shaped Hedge Finish',
      titleEs: 'Después: Fachada Renovada y Setos Podados',
      locationEn: 'Palm Bay, FL',
      locationEs: 'Palm Bay, FL',
      captionEn:
        'Full street-view result combining trimmed hedges, lifted oak canopy, spotless concrete, and vibrant new lawn coverage.',
      captionEs:
        'Resultado completo desde la calle con arbustos recortados, roble despejado, acera limpia y césped verde.',
    },
    {
      id: 'bhl-graded-pad-before',
      url: '/assets/bhl/08.jpg',
      titleEn: 'Bare-Earth Final Grade Ready for Sod',
      titleEs: 'Terreno Nivelado Listo Para Grama',
      locationEn: 'Palm Bay, FL',
      locationEs: 'Palm Bay, FL',
      captionEn:
        'Even, debris-free soil grading right up to the walkway and foundation before laying fresh Florida sod rolls.',
      captionEs:
        'Nivelación uniforme y libre de escombros hasta el borde de la acera, lista para colocar rollos de césped.',
    },
    {
      id: 'bhl-skid-steer-prep',
      url: '/assets/bhl/09.jpg',
      titleEn: 'Compact Track Loader Grading in Progress',
      titleEs: 'Maquinaria Pesada Nivelando el Lote',
      locationEn: 'Brevard County, FL',
      locationEs: 'Brevard County, FL',
      captionEn:
        'Our tracked skid-steer loader clearing, leveling, and prepping residential turf with dump trailer support on site.',
      captionEs:
        'Cargadora sobre orugas removiendo material, nivelando y preparando el terreno con remolque en sitio.',
    },
  ],
  // Verified review count (100+ Google Reviews per BHL's Facebook profile & 5.0 local directory rating).
  // Individual reviewer quotes are intentionally left empty rather than fabricated.
  reviews: [],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'Is BHL Tree and Land Services, LLC veteran-owned?',
      questionEs: '¿BHL Tree and Land Services, LLC es una empresa veteran-owned?',
      answerEn:
        'Yes! BHL Tree and Land Services, LLC is proudly veteran-owned and integrity-driven, serving Palm Bay and surrounding Brevard County communities since 2008 under owner Wonzell Scarborough.',
      answerEs:
        'Sí, BHL Tree and Land Services, LLC es una empresa veteran-owned guiada por la integridad, sirviendo a Palm Bay y Brevard County desde 2008 bajo la dirección de Wonzell Scarborough.',
    },
    {
      id: 'faq-2',
      questionEn: 'Which cities and counties do you serve?',
      questionEs: '¿Qué ciudades y condados atienden?',
      answerEn:
        'Based at 326 Krefeld Rd NW in Palm Bay, FL 32907, we serve residential and commercial clients across Palm Bay, Melbourne, West Melbourne, Malabar, Grant-Valkaria, Rockledge, Cocoa, Viera, Brevard County, and Indian River County.',
      answerEs:
        'Con base en 326 Krefeld Rd NW, Palm Bay, FL 32907, atendemos clientes residenciales y comerciales en Palm Bay, Melbourne, West Melbourne, Malabar, Grant-Valkaria, Rockledge, Cocoa, Viera, Brevard County e Indian River County.',
    },
    {
      id: 'faq-3',
      questionEn: 'How can I reach you for a free estimate?',
      questionEs: '¿Cómo puedo pedir un estimado gratis?',
      answerEn:
        'Call us directly at (321) 222-6786 (alternate BBB line: (321) 720-4905), chat with Eliza our virtual assistant, message us on Facebook, or reserve an open weekday walk-through window on the calendar above.',
      answerEs:
        'Llámanos directo al (321) 222-6786 (línea alternativa: (321) 720-4905), consulta con Eliza en el chat, escríbenos por Facebook o agenda una visita hábil en el calendario de arriba.',
    },
    {
      id: 'faq-4',
      questionEn: 'Do you offer services beyond tree removal and trimming?',
      questionEs: '¿Ofrecen servicios adicionales aparte de poda y tala?',
      answerEn:
        'Yes. Along with tree removal, pruning, and stump grinding, we handle lot clearing, bush hog mowing, land leveling and grading, excavation, sod installation, topsoil/sand/gravel/rock delivery, and fence installation or repair.',
      answerEs:
        'Sí. Además de tala, poda y destoconado, realizamos limpieza de lotes, nivelación y excavación, instalación de césped, entrega de tierra/arena/grava/piedra e instalación o reparación de cercas.',
    },
    {
      id: 'faq-5',
      questionEn: 'Do you handle both residential and commercial properties?',
      questionEs: '¿Trabajan tanto propiedades residenciales como comerciales?',
      answerEn:
        'Yes—BHL custom-tailors tree care, clearing, grading, and fencing projects for homeowners, HOAs, builders, and commercial properties across Brevard County.',
      answerEs:
        'Sí, adaptamos cada trabajo de árboles, limpieza, nivelación y cercas para hogares, comunidades, constructores y comercios en todo Brevard County.',
    },
    {
      id: 'faq-6',
      questionEn: 'What payment methods do you accept?',
      questionEs: '¿Qué métodos de pago aceptan?',
      answerEn:
        'Check payments are accepted; please ask Wonzell or call (321) 222-6786 when confirming your written estimate to review all available payment options for your job.',
      answerEs:
        'Aceptamos pagos con cheque; consulta con Wonzell o llama al (321) 222-6786 al confirmar tu propuesta para revisar todas las opciones disponibles.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Tree & Land Services Co.';
  base.business.shortName = 'Your Tree Co.';
  base.business.brandMonogram = 'YTC';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Eliza';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
