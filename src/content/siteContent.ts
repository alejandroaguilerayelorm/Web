/**
 * Contenido editable de la página web corporativa de AY TECH (ES / EN).
 * Modifica los textos y datos de contacto directamente en este archivo
 * antes de compilar la versión estática para alojamiento web (p. ej. HostGator).
 */

export type Language = 'es' | 'en';

export type PillarId = 'productivity' | 'biology' | 'environment';
export type CapabilityId =
  | 'hardware'
  | 'software'
  | 'vision'
  | 'ai'
  | 'models'
  | 'monitoring';
export type CycleStepId = 'measure' | 'analyze' | 'anticipate' | 'optimize' | 'verify';
export type OutcomeId = 'economic' | 'biological' | 'environmental';
export type SolutionId = 'feeding' | 'fines' | 'caligus' | 'microalgae' | 'srs';
export type PurposeItemId = 'vision' | 'mission' | 'inspiration' | 'motivation';

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  contactEmail: string;
  contactPhone: string;
  brand: string;
  nav: {
    valueProposition: string;
    pillars: string;
    capabilities: string;
    cycle: string;
    solutions: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    imageAlt: string;
  };
  pillars: {
    ariaLabel: string;
    items: Array<{
      id: PillarId;
      title: string;
      keywords: string;
      description: string;
    }>;
  };
  purpose: {
    title: string;
    items: Array<{
      id: PurposeItemId;
      title: string;
      text: string;
    }>;
  };
  capabilities: {
    title: string;
    subtitle: string;
    hint: string;
    items: Array<{
      id: CapabilityId;
      title: string;
      description: string;
    }>;
  };
  cycle: {
    title: string;
    subtitle: string;
    returnLabel: string;
    outcomesHeading: string;
    steps: Array<{
      id: CycleStepId;
      label: string;
      description: string;
    }>;
    outcomes: Array<{
      id: OutcomeId;
      label: string;
      description: string;
    }>;
  };
  solutions: {
    title: string;
    subtitle: string;
    bannerAlt: string;
    statusLabel: string;
    integratedSystem: {
      title: string;
      outcomes: Array<{ id: OutcomeId; label: string }>;
      core: Array<{ id: 'analyze' | 'predict' | 'decide'; label: string }>;
      inputs: Array<{ id: SolutionId; title: string; subtitle: string }>;
    };
    items: Array<{
      id: SolutionId;
      index: string;
      title: string;
      focus: string;
      description: string;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    bgAlt: string;
    details: {
      emailLabel: string;
      locationLabel: string;
      locationValue: string;
      scopeLabel: string;
      scopeValue: string;
    };
    form: {
      nameLabel: string;
      namePlaceholder: string;
      organizationLabel: string;
      organizationPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topics: Array<{ value: string; label: string }>;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      validationError: string;
      invalidEmail: string;
      privacyNote: string;
      preparedTitle: string;
      preparedDescription: string;
      openMailClient: string;
      copyMessage: string;
      copiedMessage: string;
      resetForm: string;
      mailSubjectPrefix: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  es: {
    meta: {
      title: 'AY TECH — Inteligencia aplicada a la acuicultura',
      description:
        'AY TECH: ingeniería e inteligencia artificial aplicada a la acuicultura global. Transformamos información en decisiones que generan valor.',
    },
    contactEmail: 'alejandro@aytechspa.com',
    contactPhone: '+56 9 85005884',
    brand: 'AY TECH',
    nav: {
      valueProposition: 'Propuesta de Valor',
      pillars: 'Pilares',
      capabilities: 'Capacidades Tecnológicas',
      cycle: 'Ciclo de Mejora Continua',
      solutions: 'Soluciones',
      contact: 'Contacto',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
    },
    hero: {
      kicker: 'Ingeniería e inteligencia artificial para la acuicultura global',
      title: 'Inteligencia Aplicada\nAcuicultura Global',
      subtitle: 'Transformamos datos Acuícolas en información útil para la toma de decisiones.',
      imageAlt:
        'Fiordo en Noruega cerca de Melbu entre montañas con neblina, cielo nublado y un centro de cultivo sobre aguas calmas.',
    },
    pillars: {
      ariaLabel: 'Pilares estratégicos',
      items: [
        {
          id: 'productivity',
          title: 'Productividad',
          keywords: 'Eficiencia · Costos · Rentabilidad',
          description:
            'Optimización del uso de recursos y apoyo objetivo a las decisiones operativas en terreno.',
        },
        {
          id: 'biology',
          title: 'Biología',
          keywords: 'Salud · Bienestar · Supervivencia',
          description:
            'Seguimiento continuo de variables biológicas y sanitarias para anticipar desvíos oportunamente.',
        },
        {
          id: 'environment',
          title: 'Medio ambiente',
          keywords: 'Prevención · Biodiversidad · Sostenibilidad',
          description:
            'Comprensión integrada del entorno marino para favorecer una operación preventiva y responsable.',
        },
      ],
    },
    purpose: {
      title: 'Construyendo el futuro de la acuicultura',
      items: [
        {
          id: 'vision',
          title: 'Visión',
          text: 'Una Acuicultura Global más eficiente, rentable y sostenible.',
        },
        {
          id: 'mission',
          title: 'Misión',
          text: 'Desarrollamos tecnología e inteligencia artificial para anticipar desafíos, optimizar los recursos y proteger la vida marina.',
        },
        {
          id: 'inspiration',
          title: 'Inspiración',
          text: 'Crecer en equilibrio con la Flora y Fauna Marina.',
        },
        {
          id: 'motivation',
          title: 'Motivación',
          text: 'Innovar para generar valor. Cuidar para asegurar el futuro a la humanidad.',
        },
      ],
    },
    capabilities: {
      title: 'Capacidades Tecnológicas',
      subtitle:
        'Integramos distintas disciplinas tecnológicas y datos para abordar desafíos reales.',
      hint: 'Selecciona una capacidad para ver su enfoque técnico.',
      items: [
        {
          id: 'hardware',
          title: 'Ingeniería de hardware',
          description:
            'Diseño e integración de electrónica, adquisición de señales y sistemas robustos adaptados a entornos acuícolas.',
        },
        {
          id: 'software',
          title: 'Ingeniería de software',
          description:
            'Arquitecturas de datos, interfaces claras y herramientas de visualización diseñadas para equipos operativos y técnicos.',
        },
        {
          id: 'vision',
          title: 'Visión artificial',
          description:
            'Procesamiento de imágenes y video para detectar, clasificar y cuantificar variables biológicas y físicas de forma continua.',
        },
        {
          id: 'ai',
          title: 'Inteligencia artificial',
          description:
            'Algoritmos de aprendizaje automático entrenados con datos del entorno marino para identificar patrones relevantes.',
        },
        {
          id: 'models',
          title: 'Modelos predictivos y prescriptivos',
          description:
            'Modelamiento orientado a estimar escenarios de riesgo y respaldar recomendaciones concretas antes de que ocurra el desvío.',
        },
        {
          id: 'monitoring',
          title: 'Monitoreo autónomo',
          description:
            'Captura y procesamiento sistemático de información con baja intervención humana para sostener la continuidad del dato.',
        },
      ],
    },
    cycle: {
      title: 'Ciclo de mejora continua',
      subtitle:
        'Ciclo de mejora continua que transforma datos en apoyo para la toma de decisiones.',
      returnLabel: 'Retroalimentación',
      outcomesHeading: 'Resultados esperados',
      steps: [
        {
          id: 'measure',
          label: 'Medir',
          description:
            'Adquisición sistemática y estandarizada de información física, operacional y biológica.',
        },
        {
          id: 'analyze',
          label: 'Analizar',
          description:
            'Depuración, integración e interpretación de datos mediante visión artificial e inteligencia artificial.',
        },
        {
          id: 'anticipate',
          label: 'Predecir',
          description:
            'Detección temprana de tendencias, anomalías y condiciones de riesgo productivo, sanitario o ambiental.',
        },
        {
          id: 'optimize',
          label: 'Optimizar',
          description:
            'Soporte objetivo para ajustar parámetros operativos y focalizar acciones preventivas con criterio técnico.',
        },
        {
          id: 'verify',
          label: 'Verificar',
          description:
            'Evaluación del efecto real de cada decisión tomada para retroalimentar y calibrar el ciclo.',
        },
      ],
      outcomes: [
        {
          id: 'economic',
          label: 'Valor económico',
          description: 'Mayor disciplina operativa y uso más eficiente de insumos.',
        },
        {
          id: 'biological',
          label: 'Valor biológico',
          description: 'Enfoque preventivo centrado en la salud y bienestar animal.',
        },
        {
          id: 'environmental',
          label: 'Valor ambiental',
          description: 'Menor pérdida de alimento e integración responsable con el ecosistema.',
        },
      ],
    },
    solutions: {
      title: 'Soluciones',
      subtitle:
        'Buscamos integrar nuestras soluciones tecnológicas en un único sistema, para anticipar riesgos, optimizar procesos y mejorar la toma de decisiones.',
      bannerAlt:
        'Cardumen de salmones nadando libremente entre algas en aguas cristalinas de un fiordo.',
      statusLabel: 'En desarrollo',
      integratedSystem: {
        title: 'Sistema integrado de inteligencia acuícola',
        outcomes: [
          { id: 'economic', label: 'Valor económico' },
          { id: 'biological', label: 'Valor biológico' },
          { id: 'environmental', label: 'Valor ambiental' },
        ],
        core: [
          { id: 'analyze', label: 'Analizar' },
          { id: 'predict', label: 'Predecir' },
          { id: 'decide', label: 'Apoyar decisiones' },
        ],
        inputs: [
          { id: 'fines', title: 'Fino Partido', subtitle: 'Integridad del alimento' },
          { id: 'caligus', title: 'Larvas de Caligus', subtitle: 'Monitoreo de larvas' },
          { id: 'srs', title: 'SRS', subtitle: 'Vigilancia sanitaria' },
          { id: 'microalgae', title: 'FAN', subtitle: 'Riesgo ambiental' },
          { id: 'feeding', title: 'Alimentación Inteligente', subtitle: 'Comportamiento alimentario' },
        ],
      },
      items: [
        {
          id: 'fines',
          index: '01',
          title: 'Fino Partido',
          focus: 'Calidad de insumo',
          description:
            'Visión artificial y sensado para evaluar la integridad del pellet y detectar finos y partículas quebradas.',
        },
        {
          id: 'caligus',
          index: '02',
          title: 'Larvas Caligus',
          focus: 'Vigilancia sanitaria',
          description:
            'Observación automatizada y análisis de datos para apoyar la detección y el seguimiento de larvas de piojo de mar.',
        },
        {
          id: 'srs',
          index: '03',
          title: 'SRS',
          focus: 'Gestión biológica',
          description:
            'Modelos predictivos y variables ambientales para fortalecer la vigilancia preventiva frente a piscirickettsiosis.',
        },
        {
          id: 'microalgae',
          index: '04',
          title: 'FAN',
          focus: 'Prevención ambiental',
          description:
            'Monitoreo de microalgas orientado a la detección oportuna de variaciones y alerta temprana ante floraciones algales nocivas.',
        },
        {
          id: 'feeding',
          index: '05',
          title: 'Alimentación Inteligente',
          focus: 'Eficiencia operativa',
          description:
            'Sistema orientado a analizar el comportamiento alimentario y las condiciones del entorno para apoyar decisiones oportunas sobre la entrega de alimento.',
        },
      ],
    },
    contact: {
      title: 'Contacto',
      subtitle:
        'Conversemos sobre colaboración técnica, líneas de desarrollo o requerimientos de ingeniería aplicada a la acuicultura.',
      bgAlt: 'Vista serena de un fiordo austral al amanecer con aguas calmas y montañas nevadas.',
      details: {
        emailLabel: 'Correo directo',
        locationLabel: 'Base operativa',
        locationValue: 'Chile · Alcance global',
        scopeLabel: 'Enfoque',
        scopeValue: 'Ingeniería, visión artificial e IA aplicada',
      },
      form: {
        nameLabel: 'Nombre',
        namePlaceholder: 'Tu nombre completo',
        organizationLabel: 'Organización',
        organizationPlaceholder: 'Empresa o institución (opcional)',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'nombre@organizacion.com',
        topicLabel: 'Tema de consulta',
        topics: [
          { value: 'General', label: 'Consulta general' },
          { value: 'Alimentación inteligente', label: 'Alimentación inteligente' },
          { value: 'Fino Partido', label: 'Fino Partido' },
          { value: 'Caligus', label: 'Caligus' },
          { value: 'Microalgas y FAN', label: 'Microalgas y FAN' },
          { value: 'SRS', label: 'SRS' },
          { value: 'Colaboración técnica', label: 'Colaboración técnica' },
        ],
        messageLabel: 'Mensaje',
        messagePlaceholder: 'Cuéntanos brevemente tu consulta o proyecto.',
        submitButton: 'Preparar mensaje',
        validationError: 'Por favor completa tu nombre, correo electrónico y mensaje.',
        invalidEmail: 'Ingresa una dirección de correo electrónico válida.',
        privacyNote:
          'Este sitio es estático: tu mensaje se prepara localmente para enviarlo desde tu cliente de correo o copiarlo.',
        preparedTitle: 'Mensaje listo para enviar',
        preparedDescription:
          'Como este sitio no utiliza servidor ni base de datos, puedes abrir tu correo con los datos precargados o copiar el texto.',
        openMailClient: 'Abrir correo',
        copyMessage: 'Copiar texto',
        copiedMessage: 'Copiado',
        resetForm: 'Editar mensaje',
        mailSubjectPrefix: 'Consulta web AY TECH',
      },
    },
    footer: {
      tagline: 'Ingeniería e inteligencia artificial aplicada a la acuicultura global.',
      rights: '© 2026 AY TECH. Todos los derechos reservados.',
    },
  },
  en: {
    meta: {
      title: 'AY TECH — Intelligence applied to aquaculture',
      description:
        'AY TECH: engineering and artificial intelligence applied to global aquaculture. We turn information into decisions that create value.',
    },
    contactEmail: 'alejandro@aytechspa.com',
    contactPhone: '+56 9 85005884',
    brand: 'AY TECH',
    nav: {
      valueProposition: 'Value Proposition',
      pillars: 'Pillars',
      capabilities: 'Technological Capabilities',
      cycle: 'Continuous Improvement Cycle',
      solutions: 'Solutions',
      contact: 'Contact',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'Engineering and artificial intelligence for global aquaculture',
      title: 'Applied Intelligence\nGlobal Aquaculture',
      subtitle: 'We turn aquaculture data into useful information for decision-making.',
      imageAlt:
        'Norwegian fjord near Melbu framed by misty mountains, overcast sky, and an aquaculture site on calm waters.',
    },
    pillars: {
      ariaLabel: 'Core pillars',
      items: [
        {
          id: 'productivity',
          title: 'Productivity',
          keywords: 'Efficiency · Costs · Profitability',
          description:
            'Disciplined resource optimization and objective support for day-to-day operational decisions.',
        },
        {
          id: 'biology',
          title: 'Biology',
          keywords: 'Health · Welfare · Survival',
          description:
            'Continuous tracking of biological and sanitary indicators to anticipate deviations early.',
        },
        {
          id: 'environment',
          title: 'Environment',
          keywords: 'Prevention · Biodiversity · Sustainability',
          description:
            'Integrated understanding of the marine ecosystem to enable preventive and responsible operations.',
        },
      ],
    },
    purpose: {
      title: 'Building the future of aquaculture',
      items: [
        {
          id: 'vision',
          title: 'Vision',
          text: 'A more efficient, profitable, and sustainable Global Aquaculture.',
        },
        {
          id: 'mission',
          title: 'Mission',
          text: 'We develop technology and artificial intelligence to anticipate challenges, optimize resources, and protect marine life.',
        },
        {
          id: 'inspiration',
          title: 'Inspiration',
          text: 'Growing in balance with Marine Flora and Fauna.',
        },
        {
          id: 'motivation',
          title: 'Motivation',
          text: 'Innovating to create value. Caring to secure humanity’s future.',
        },
      ],
    },
    capabilities: {
      title: 'Technological Capabilities',
      subtitle:
        'We integrate diverse technological disciplines and data to address real-world challenges.',
      hint: 'Select a capability to explore its technical focus.',
      items: [
        {
          id: 'hardware',
          title: 'Hardware engineering',
          description:
            'Design and integration of electronics, signal acquisition, and rugged systems suited for marine conditions.',
        },
        {
          id: 'software',
          title: 'Software engineering',
          description:
            'Data architectures, clear interfaces, and visualization tools built for operational and technical teams.',
        },
        {
          id: 'vision',
          title: 'Computer vision',
          description:
            'Image and video processing to continuously detect, classify, and quantify biological and physical indicators.',
        },
        {
          id: 'ai',
          title: 'Artificial intelligence',
          description:
            'Machine learning algorithms trained on marine environment data to surface meaningful operational patterns.',
        },
        {
          id: 'models',
          title: 'Predictive & prescriptive models',
          description:
            'Modeling designed to estimate risk scenarios and support concrete recommendations ahead of deviations.',
        },
        {
          id: 'monitoring',
          title: 'Autonomous monitoring',
          description:
            'Systematic data capture and processing with minimal manual intervention to sustain data continuity.',
        },
      ],
    },
    cycle: {
      title: 'Continuous improvement cycle',
      subtitle:
        'Continuous improvement cycle that turns data into decision-making support.',
      returnLabel: 'Feedback',
      outcomesHeading: 'Target outcomes',
      steps: [
        {
          id: 'measure',
          label: 'Measure',
          description:
            'Systematic, standardized acquisition of physical, operational, and biological information.',
        },
        {
          id: 'analyze',
          label: 'Analyze',
          description:
            'Data cleansing, integration, and interpretation through computer vision and artificial intelligence.',
        },
        {
          id: 'anticipate',
          label: 'Predict',
          description:
            'Early identification of trends, anomalies, and emerging productive, sanitary, or environmental risks.',
        },
        {
          id: 'optimize',
          label: 'Optimize',
          description:
            'Objective support to refine operating parameters and prioritize preventive actions.',
        },
        {
          id: 'verify',
          label: 'Verify',
          description:
            'Evaluation of real outcomes from every decision to feed back and recalibrate the cycle.',
        },
      ],
      outcomes: [
        {
          id: 'economic',
          label: 'Economic value',
          description: 'Greater operational discipline and efficient use of inputs.',
        },
        {
          id: 'biological',
          label: 'Biological value',
          description: 'Preventive focus centered on animal health and welfare.',
        },
        {
          id: 'environmental',
          label: 'Environmental value',
          description: 'Lower feed waste and responsible stewardship of the marine ecosystem.',
        },
      ],
    },
    solutions: {
      title: 'Solutions',
      subtitle:
        'We aim to integrate our technological solutions into a single system to anticipate risks, optimize processes, and improve decision-making.',
      bannerAlt:
        'School of salmon swimming freely over marine kelp in clear cold fjord waters.',
      statusLabel: 'In development',
      integratedSystem: {
        title: 'Integrated aquaculture intelligence system',
        outcomes: [
          { id: 'economic', label: 'Economic value' },
          { id: 'biological', label: 'Biological value' },
          { id: 'environmental', label: 'Environmental value' },
        ],
        core: [
          { id: 'analyze', label: 'Analyze' },
          { id: 'predict', label: 'Predict' },
          { id: 'decide', label: 'Support decisions' },
        ],
        inputs: [
          { id: 'fines', title: 'Fines & broken pellets', subtitle: 'Feed integrity' },
          { id: 'caligus', title: 'Caligus larvae', subtitle: 'Larvae monitoring' },
          { id: 'srs', title: 'SRS', subtitle: 'Health surveillance' },
          { id: 'microalgae', title: 'HABs', subtitle: 'Environmental risk' },
          { id: 'feeding', title: 'Smart Feeding', subtitle: 'Feeding behavior' },
        ],
      },
      items: [
        {
          id: 'fines',
          index: '01',
          title: 'Fines & broken pellets',
          focus: 'Feed quality',
          description:
            'Computer vision and sensing to assess pellet integrity and detect fines and broken particles.',
        },
        {
          id: 'caligus',
          index: '02',
          title: 'Caligus larvae',
          focus: 'Health surveillance',
          description:
            'Automated observation and data analysis to support sea lice larvae detection and tracking.',
        },
        {
          id: 'srs',
          index: '03',
          title: 'SRS',
          focus: 'Biological management',
          description:
            'Predictive models and environmental indicators to strengthen preventive surveillance of piscirickettsiosis.',
        },
        {
          id: 'microalgae',
          index: '04',
          title: 'HABs',
          focus: 'Environmental prevention',
          description:
            'Microalgae monitoring oriented toward timely detection of shifts and early awareness of harmful algal blooms.',
        },
        {
          id: 'feeding',
          index: '05',
          title: 'Smart Feeding',
          focus: 'Operational efficiency',
          description:
            'System designed to analyze feeding behavior and environmental conditions to support timely feed delivery decisions.',
        },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle:
        'Let us discuss technical collaborations, development initiatives, or applied engineering inquiries for aquaculture.',
      bgAlt: 'Tranquil southern fjord at dawn with calm deep water and snow-dusted peaks.',
      details: {
        emailLabel: 'Direct email',
        locationLabel: 'Operating base',
        locationValue: 'Chile · Global reach',
        scopeLabel: 'Focus',
        scopeValue: 'Engineering, computer vision & applied AI',
      },
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your full name',
        organizationLabel: 'Organization',
        organizationPlaceholder: 'Company or institution (optional)',
        emailLabel: 'Email address',
        emailPlaceholder: 'name@organization.com',
        topicLabel: 'Inquiry topic',
        topics: [
          { value: 'General', label: 'General inquiry' },
          { value: 'Smart feeding', label: 'Smart feeding' },
          { value: 'Fines & broken pellets', label: 'Fines & broken pellets' },
          { value: 'Caligus (Sea lice)', label: 'Caligus (Sea lice)' },
          { value: 'Microalgae & HABs', label: 'Microalgae & HABs' },
          { value: 'SRS', label: 'SRS' },
          { value: 'Technical collaboration', label: 'Technical collaboration' },
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'Briefly share your inquiry or project context.',
        submitButton: 'Prepare message',
        validationError: 'Please complete your name, email address, and message.',
        invalidEmail: 'Please enter a valid email address.',
        privacyNote:
          'This is a static site: your message is formatted locally to send via your email client or copy to clipboard.',
        preparedTitle: 'Message ready to send',
        preparedDescription:
          'Because this site runs without a backend server or database, you can open your email app pre-filled or copy the text below.',
        openMailClient: 'Open email app',
        copyMessage: 'Copy text',
        copiedMessage: 'Copied',
        resetForm: 'Edit message',
        mailSubjectPrefix: 'AY TECH Web Inquiry',
      },
    },
    footer: {
      tagline: 'Engineering and artificial intelligence applied to global aquaculture.',
      rights: '© 2026 AY TECH. All rights reserved.',
    },
  },
};
