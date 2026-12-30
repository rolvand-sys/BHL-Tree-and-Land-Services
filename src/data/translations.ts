export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Estimator',
      schedule: 'Free Quote',
      services: 'Services',
      ourWork: 'Projects',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Google Reviews · Veteran-Owned',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(321) 555-0199',
      locationLabel: 'Property Address or City',
      locationPlaceholder: 'e.g. Palm Bay, Melbourne, Malabar or Rockledge',
      acreageLabel: 'Primary Service Needed',
      acreageOptions: [
        'Tree Removal / Hazardous Tree',
        'Tree Trimming, Pruning & Canopy Care',
        'Stump Grinding & Root Removal',
        'Lot Clearing, Grading & Sod Prep',
        'Fence Installation / Repair & Material Delivery',
      ],
      submitButton: 'Get Your Free Estimate',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Free Estimate Request Received',
      successMessage:
        'Thank you! Wonzell Scarborough and BHL Tree and Land Services, LLC will reach out promptly — or call us directly at (321) 222-6786.',
      successReset: 'Submit another property',
    },
    estimator: {
      step1Title: '1. Select Your Property or Acreage',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 0.50)',
      customAcreagePlaceholder: 'e.g. 0.50',
      customAcreageHint: 'Enter any size from 0.25 to 100+ acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Service Scope & Density',
      step3Title: '3. Optional Add-Ons, Sod & Fencing',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Tree Care & Land Clearing',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. Estimates are always free—a quick on-site walk-through lets us check tree height, roofline clearance, access width, and project scope. Book directly with Eliza, our virtual assistant, or on the weekday calendar below.',
      estimateNoteAssistantCta: 'Book with Eliza (Virtual Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(321) 555-0142',
      addressLabel: 'Property Address / City',
      addressPlaceholder: 'Palm Bay / Melbourne / West Melbourne / Malabar',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Future project (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Free Quote',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'BHL Tree and Land Services, LLC will review your property specs and follow up to coordinate your free on-site consultation.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Scope',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: 'BHL Tree and Land Services, LLC',
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Verified Review',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Service Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Jordan Miller',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(321) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / City',
      propertyAddressPlaceholder: 'Palm Bay / Melbourne / Brevard County, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Summary',
      acreagePlaceholder: 'e.g. Oak Tree Removal, Stump Grinding & Sod Prep',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Tree Removal',
          line: '• Safe sectional tree removal, lowering near structures, and full debris haul-off.',
        },
        {
          label: 'Tree Trimming',
          line: '• Live oak / palm crown lifting, deadwood pruning, and shrub shaping with full cleanup.',
        },
        {
          label: 'Stump Grinding',
          line: '• Below-grade stump grinding, root chase cleanup, and backfill leveling.',
        },
        {
          label: 'Lot Clearing & Grading',
          line: '• Lot clearing, bush hog mowing, land leveling, grading, and excavation prep.',
        },
        {
          label: 'Sod / Materials / Fence',
          line: '• Sod installation, topsoil/sand/gravel/rock delivery, or fence installation & repair.',
        },
      ],
      scopePlaceholder:
        'Describe tree removal, pruning, stump grinding, lot clearing, grading, sod, material delivery, or fencing...',
      scopeFallback:
        'Tree care, land clearing, and clean site finish per free on-site consultation.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard Brevard & Indian River County tree care and land services terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Tree & Land Services Terms',
      standardTerms: [
        {
          title: 'Utilities & Underground Hazards:',
          body: 'Client will mark or disclose private irrigation lines, septic tanks, drainfields, wells, low-voltage wiring, hidden concrete, or fencing prior to mobilization.',
        },
        {
          title: 'Debris & Stump Scope:',
          body: 'All limb/log hauling, stump grinding depth, fill dirt/gravel delivery, or sod installation apply strictly where itemized in the scope above.',
        },
        {
          title: 'Permits & Property Access:',
          body: 'Client confirms property boundaries, clear equipment gate access, and any applicable municipal, county, or HOA approvals.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling may adjust for heavy rain or high wind to protect crew safety and turf integrity. Check payments accepted; final balance is due upon completion.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'BHL Tree and Land Services, LLC · 326 Krefeld Rd NW, Palm Bay, FL 32907 · (321) 222-6786',
      authorizedContractorLabel: 'Owner / CEO · Wonzell Scarborough',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Cita Gratis',
      services: 'Servicios',
      ourWork: 'Proyectos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas en Google · Veteran-Owned',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(321) 555-0199',
      locationLabel: 'Dirección o Ciudad de la Propiedad',
      locationPlaceholder: 'Ej. Palm Bay, Melbourne, Malabar o Rockledge',
      acreageLabel: 'Servicio Principal Requerido',
      acreageOptions: [
        'Tala de Árbol / Árbol Peligroso',
        'Poda y Levantamiento de Copa',
        'Destoconado y Retiro de Tocones',
        'Limpieza de Lote, Nivelación y Césped',
        'Cercas y Entrega de Tierra / Grava',
      ],
      submitButton: 'Solicitar Estimado Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación de la propiedad.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! Wonzell Scarborough y BHL Tree and Land Services, LLC te responderán pronto — o llámanos directo al (321) 222-6786.',
      successReset: 'Enviar otra propiedad',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Terreno',
      customAcreageLabel: 'Tamaño en acres (admite decimales, ej. 0.50)',
      customAcreagePlaceholder: 'Ej. 0.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.25 hasta 100+ acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Alcance del Servicio y Densidad',
      step3Title: '3. Adicionales, Césped y Cercas',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Árboles y Limpieza',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Los estimados siempre son gratis: realizamos una visita rápida para revisar altura de árboles, cercanía a techos, accesos y alcance. Puedes agendarla con Eliza, nuestra asistente virtual, o en el calendario de abajo.',
      estimateNoteAssistantCta: 'Reservar con Eliza (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(321) 555-0142',
      addressLabel: 'Dirección o Ciudad',
      addressPlaceholder: 'Palm Bay / Melbourne / West Melbourne / Malabar',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Proyecto futuro (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Cita Gratis',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección de la propiedad.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'BHL Tree and Land Services, LLC revisará los detalles de tu terreno y te contactará para coordinar tu consulta gratuita.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Alcance',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: 'BHL Tree and Land Services, LLC',
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña Verificada',
    },
    footer: {
      contactTitle: 'Contacto y Base',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Alejandro Torres',
      clientNameFallback: 'Propietario',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(321) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Ciudad',
      propertyAddressPlaceholder: 'Palm Bay / Melbourne / Brevard County, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Área / Alcance',
      acreagePlaceholder: 'Ej. Tala de Roble, Destoconado y Césped',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Tala de Árboles',
          line: '• Tala segura por secciones cerca de estructuras y acarreo completo de residuos.',
        },
        {
          label: 'Poda de Copa',
          line: '• Levantamiento de copa, poda de ramas secas y arbustos con limpieza final.',
        },
        {
          label: 'Destoconado',
          line: '• Triturado de tocones bajo nivel, limpieza de raíces y relleno nivelado.',
        },
        {
          label: 'Limpieza y Nivelación',
          line: '• Despeje de lotes, nivelación, drenaje y preparación con maquinaria.',
        },
        {
          label: 'Césped / Materiales / Cercas',
          line: '• Instalación de césped, entrega de tierra/grava/piedra o cercas.',
        },
      ],
      scopePlaceholder:
        'Describe tala, poda, destoconado, limpieza de lote, nivelación, césped, entrega de materiales o cercas...',
      scopeFallback:
        'Servicio de árboles, limpieza de terreno y acabado limpio según evaluación gratuita en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de cuidado de árboles y terrenos en Brevard e Indian River County.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios y Obstáculos Subterráneos:',
          body: 'El cliente señalará líneas de riego, tanques sépticos, pozos, cables ocultos, concreto o cercas antes de iniciar maniobras.',
        },
        {
          title: 'Acarreo y Destoconado:',
          body: 'El acarreo de ramas/troncos, profundidad de destoconado, entrega de materiales o instalación de césped aplican según el alcance anterior.',
        },
        {
          title: 'Permisos y Acceso:',
          body: 'El cliente confirma linderos, acceso para maquinaria y permisos municipales, del condado o HOA cuando apliquen.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación puede ajustarse ante lluvia intensa o viento fuerte. Aceptamos cheque; el saldo vence al concluir y revisar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'BHL Tree and Land Services, LLC · 326 Krefeld Rd NW, Palm Bay, FL 32907 · (321) 222-6786',
      authorizedContractorLabel: 'Propietario / CEO · Wonzell Scarborough',
    },
  },
};
