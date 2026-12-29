/**
 * Contenido editable de la página web corporativa de AY TECH (ES / EN / NB).
 * Modifica los textos y datos de contacto directamente en este archivo
 * antes de compilar la versión estática para alojamiento web (p. ej. HostGator).
 */

export type Language = 'es' | 'en' | 'nb';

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
      title: 'AY TECH — Inteligencia Aplicada a la Acuicultura Global',
      description:
        'AY TECH SpA en Puerto Montt, Chile: inteligencia artificial, visión artificial, hardware, software, robótica y monitoreo autónomo para la acuicultura.',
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
      title: 'Inteligencia Aplicada a la\nAcuicultura Global',
      subtitle: 'Transformamos datos acuícolas en información útil para la toma de decisiones.',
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
      title: 'Construyendo el futuro de la Acuicultura.',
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
          id: 'ai',
          title: 'Inteligencia Artificial',
          description:
            'Entrenamiento de modelos de IA para identificar patrones, establecer relaciones y realizar inferencias a partir de datos productivos, biológicos y ambientales.',
        },
        {
          id: 'vision',
          title: 'Visión Artificial',
          description:
            'Procesamiento de imágenes y video para detectar, clasificar, cuantificar variables biológicas y físicas de forma continua.',
        },
        {
          id: 'models',
          title: 'Modelos Predictivos y Prescriptivos',
          description:
            'Modelamiento orientado a estimar escenarios de riesgo y generar recomendaciones para orientar decisiones preventivas',
        },
        {
          id: 'monitoring',
          title: 'Monitoreo Autónomo',
          description:
            'Integración de hardware y software para la captura automatizada de datos y el monitoreo continuo del entorno acuícola.',
        },
        {
          id: 'hardware',
          title: 'Ingeniería de Hardware y Robótica',
          description:
            'Diseño e Integración Sist. Electrónicos, Robóticos, Sensores, adaptados a entornos acuícolas.',
        },
        {
          id: 'software',
          title: 'Ingeniería de Software',
          description:
            'Diseño de arquitecturas de datos e interfaces para integrar, gestionar y visualizar información que apoye la gestión operativa y técnica.',
        },
      ],
    },
    cycle: {
      title: 'Ciclo de mejora continua',
      subtitle:
        'De los datos a las decisiones, y de las decisiones a resultados medibles.',
      returnLabel: 'Retroalimentación',
      outcomesHeading: 'Resultados esperados',
      steps: [
        {
          id: 'measure',
          label: 'Medir',
          description:
            'Capturar datos productivos, biológicos y ambientales.',
        },
        {
          id: 'analyze',
          label: 'Analizar',
          description:
            'Integrar datos e identificar patrones.',
        },
        {
          id: 'anticipate',
          label: 'Predecir',
          description:
            'Estimar la evolución de variables y anticipar riesgos.',
        },
        {
          id: 'optimize',
          label: 'Optimizar',
          description:
            'Recomendar ajustes y acciones preventivas.',
        },
        {
          id: 'verify',
          label: 'Verificar',
          description:
            'Evaluar los resultados y retroalimentar el sistema.',
        },
      ],
      outcomes: [
        {
          id: 'economic',
          label: 'Valor Económico',
          description: 'Eficiencia productiva, reducción de pérdidas y costos.',
        },
        {
          id: 'biological',
          label: 'Valor Biológico',
          description: 'Salud y bienestar de los peces.',
        },
        {
          id: 'environmental',
          label: 'Valor Ambiental',
          description: 'Uso eficiente de recursos y menor impacto en los ecosistemas marinos.',
        },
      ],
    },
    solutions: {
      title: 'Soluciones',
      subtitle:
        'Buscamos integrar nuestras soluciones tecnológicas y los datos productivos, biológicos y ambientales en un único sistema de inteligencia acuícola para anticipar riesgos, optimizar procesos y mejorar la toma de decisiones.',
      bannerAlt:
        'Cardumen de salmones nadando libremente entre algas en aguas cristalinas de un fiordo.',
      statusLabel: 'En desarrollo',
      integratedSystem: {
        title: 'Sistema Integrado de Inteligencia Acuícola',
        outcomes: [
          { id: 'economic', label: 'Valor Económico' },
          { id: 'biological', label: 'Valor Biológico' },
          { id: 'environmental', label: 'Valor Ambiental' },
        ],
        core: [
          { id: 'analyze', label: 'Analizar' },
          { id: 'predict', label: 'Predecir' },
          { id: 'decide', label: 'Apoyar decisiones' },
        ],
        inputs: [
          { id: 'caligus', title: 'Larvas de Caligus', subtitle: 'Red de Monitoreo' },
          { id: 'srs', title: 'SRS', subtitle: 'Red de Monitoreo' },
          { id: 'fines', title: 'Fino Partido', subtitle: 'Integridad del alimento' },
          { id: 'microalgae', title: 'FAN', subtitle: 'Red de Monitoreo' },
          { id: 'feeding', title: 'Alimentación Inteligente', subtitle: 'Comportamiento alimentario' },
        ],
      },
      items: [
        {
          id: 'caligus',
          index: '01',
          title: 'Larvas Caligus',
          focus: 'Vigilancia sanitaria',
          description:
            'Red de monitoreo autónomo y simultáneo en múltiples centros de cultivo para cuantificar la concentración y distribución de larvas en la columna de agua y anticipar riesgos de infestación a escala territorial.',
        },
        {
          id: 'srs',
          index: '02',
          title: 'SRS',
          focus: 'Gestión biológica',
          description:
            'Red de monitoreo autónomo y simultáneo en múltiples centros de cultivo, mediante análisis de ADN ambiental en agua de mar y modelos predictivos para evaluar el riesgo de SRS a escala territorial.',
        },
        {
          id: 'fines',
          index: '03',
          title: 'Fino Partido',
          focus: 'Calidad de insumo',
          description:
            'Monitoreo de la velocidad e integridad del pellet para optimizar su transporte y reducir el deterioro del alimento.',
        },
        {
          id: 'microalgae',
          index: '04',
          title: 'FAN',
          focus: 'Prevención ambiental',
          description:
            'Red de monitoreo autónomo y simultáneo en múltiples centros de cultivo para identificar, cuantificar y evaluar la distribución de microalgas en la columna de agua y anticipar riesgos de floraciones algales nocivas a escala territorial.',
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
        'Desarrollemos juntos soluciones para tus desafíos productivos, sanitarios y ambientales.',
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
      title: 'AY TECH — Intelligence Applied to Global Aquaculture',
      description:
        'AY TECH SpA in Puerto Montt, Chile: artificial intelligence, computer vision, hardware, software, robotics, and autonomous monitoring for aquaculture.',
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
      title: 'Intelligence applied to\nGlobal Aquaculture',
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
      title: 'Building the future of Aquaculture.',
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
          id: 'ai',
          title: 'Artificial intelligence',
          description:
            'Training AI models to identify patterns, establish relationships, and make inferences from productive, biological, and environmental data.',
        },
        {
          id: 'vision',
          title: 'Computer vision',
          description:
            'Image and video processing to continuously detect, classify, and quantify biological and physical indicators.',
        },
        {
          id: 'models',
          title: 'Predictive & prescriptive models',
          description:
            'Modeling aimed at estimating risk scenarios and generating recommendations to guide preventive decisions.',
        },
        {
          id: 'monitoring',
          title: 'Autonomous monitoring',
          description:
            'Integration of hardware and software for automated data capture and continuous monitoring of the aquaculture environment.',
        },
        {
          id: 'hardware',
          title: 'Hardware Engineering and Robotics',
          description:
            'Design and integration of electronic systems, robotics, and sensors adapted to aquaculture environments.',
        },
        {
          id: 'software',
          title: 'Software engineering',
          description:
            'Design of data architectures and interfaces to integrate, manage, and visualize information supporting operational and technical management.',
        },
      ],
    },
    cycle: {
      title: 'Continuous improvement cycle',
      subtitle:
        'From data to decisions, and from decisions to measurable results.',
      returnLabel: 'Feedback',
      outcomesHeading: 'Target outcomes',
      steps: [
        {
          id: 'measure',
          label: 'Measure',
          description:
            'Capture productive, biological, and environmental data.',
        },
        {
          id: 'analyze',
          label: 'Analyze',
          description:
            'Integrate data and identify patterns.',
        },
        {
          id: 'anticipate',
          label: 'Predict',
          description:
            'Estimate variable trends and anticipate risks.',
        },
        {
          id: 'optimize',
          label: 'Optimize',
          description:
            'Recommend adjustments and preventive actions.',
        },
        {
          id: 'verify',
          label: 'Verify',
          description:
            'Evaluate results and feed back into the system.',
        },
      ],
      outcomes: [
        {
          id: 'economic',
          label: 'Economic value',
          description: 'Productive efficiency, reduced losses, and lower costs.',
        },
        {
          id: 'biological',
          label: 'Biological value',
          description: 'Fish health and welfare.',
        },
        {
          id: 'environmental',
          label: 'Environmental value',
          description: 'Efficient resource use and lower impact on marine ecosystems.',
        },
      ],
    },
    solutions: {
      title: 'Solutions',
      subtitle:
        'We aim to integrate our technological solutions along with productive, biological, and environmental data into a single aquaculture intelligence system to anticipate risks, optimize processes, and improve decision-making.',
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
          { id: 'caligus', title: 'Caligus larvae', subtitle: 'Monitoring Network' },
          { id: 'srs', title: 'SRS', subtitle: 'Monitoring Network' },
          { id: 'fines', title: 'Fines & broken pellets', subtitle: 'Feed integrity' },
          { id: 'microalgae', title: 'HABs', subtitle: 'Monitoring Network' },
          { id: 'feeding', title: 'Smart Feeding', subtitle: 'Feeding behavior' },
        ],
      },
      items: [
        {
          id: 'caligus',
          index: '01',
          title: 'Caligus larvae',
          focus: 'Health surveillance',
          description:
            'Autonomous, simultaneous monitoring network across multiple farming sites to quantify larvae concentration and distribution in the water column and anticipate infestation risks at a territorial scale.',
        },
        {
          id: 'srs',
          index: '02',
          title: 'SRS',
          focus: 'Biological management',
          description:
            'Autonomous, simultaneous monitoring network across multiple farming sites, using environmental DNA analysis in seawater and predictive models to assess SRS risk at a territorial scale.',
        },
        {
          id: 'fines',
          index: '03',
          title: 'Fines & broken pellets',
          focus: 'Feed quality',
          description:
            'Monitoring of pellet velocity and integrity to optimize transport and reduce feed degradation.',
        },
        {
          id: 'microalgae',
          index: '04',
          title: 'HABs',
          focus: 'Environmental prevention',
          description:
            'Autonomous, simultaneous monitoring network across multiple farming sites to identify, quantify, and evaluate microalgae distribution in the water column and anticipate harmful algal bloom risks at a territorial scale.',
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
        'Let us develop solutions together for your productive, sanitary, and environmental challenges.',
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
  nb: {
    meta: {
      title: 'AY TECH — Anvendt intelligens for global akvakultur',
      description:
        'AY TECH SpA i Puerto Montt, Chile: kunstig intelligens, datasyn, maskinvare, programvare, robotikk og autonom overvåking for akvakultur.',
    },
    contactEmail: 'alejandro@aytechspa.com',
    contactPhone: '+56 9 85005884',
    brand: 'AY TECH',
    nav: {
      valueProposition: 'Verdiforslag',
      pillars: 'Pilarer',
      capabilities: 'Teknologiske kapasiteter',
      cycle: 'Kontinuerlig forbedringssyklus',
      solutions: 'Løsninger',
      contact: 'Kontakt',
      menuOpen: 'Åpne meny',
      menuClose: 'Lukk meny',
    },
    hero: {
      kicker: 'Ingeniørkunst og kunstig intelligens for global akvakultur',
      title: 'Anvendt intelligens for\nglobal akvakultur',
      subtitle: 'Vi gjør akvakulturdata om til nyttig informasjon for beslutningstaking.',
      imageAlt:
        'Norsk fjord nær Melbu omkranset av tåkete fjell, overskyet himmel og et oppdrettsanlegg på stille vann.',
    },
    pillars: {
      ariaLabel: 'Strategiske pilarer',
      items: [
        {
          id: 'productivity',
          title: 'Produktivitet',
          keywords: 'Effektivitet · Kostnader · Lønnsomhet',
          description:
            'Optimalisert ressursbruk og objektiv støtte til operative beslutninger i felt.',
        },
        {
          id: 'biology',
          title: 'Biologi',
          keywords: 'Helse · Velferd · Overlevelse',
          description:
            'Kontinuerlig oppmerksomhet på fiskehelse, fiskevelferd og risikoforebygging.',
        },
        {
          id: 'environment',
          title: 'Miljø',
          keywords: 'Forebygging · Biologisk mangfold · Bærekraft',
          description:
            'Ansvarlig overvåking av det marine miljøet og reduksjon av fôrtap.',
        },
      ],
    },
    purpose: {
      title: 'Vi bygger fremtidens akvakultur.',
      items: [
        {
          id: 'vision',
          title: 'Visjon',
          text: 'En mer effektiv, lønnsom og bærekraftig global akvakultur.',
        },
        {
          id: 'mission',
          title: 'Misjon',
          text: 'Vi utvikler teknologi og kunstig intelligens for å forutse utfordringer, optimalisere ressurser og beskytte marint liv.',
        },
        {
          id: 'inspiration',
          title: 'Inspirasjon',
          text: 'Å vokse i balanse med marin flora og fauna.',
        },
        {
          id: 'motivation',
          title: 'Motivasjon',
          text: 'Å innovere for å skape verdi. Å ta vare på for å sikre fremtiden for menneskeheten.',
        },
      ],
    },
    capabilities: {
      title: 'Teknologiske kapasiteter',
      subtitle:
        'Vi integrerer ulike teknologiske disipliner og data for å løse virkelige utfordringer.',
      hint: 'Velg en kapasitet for å se teknisk fokus.',
      items: [
        {
          id: 'ai',
          title: 'Kunstig intelligens',
          description:
            'Trening av KI-modeller for å identifisere mønstre, avdekke sammenhenger og trekke slutninger fra produksjons-, biologiske og miljødata.',
        },
        {
          id: 'vision',
          title: 'Datasyn',
          description:
            'Bilde- og videobehandling for kontinuerlig deteksjon, klassifisering og kvantifisering av biologiske og fysiske variabler.',
        },
        {
          id: 'models',
          title: 'Prediktive og preskriptive modeller',
          description:
            'Modellering rettet mot å estimere risikoscenarier og gi anbefalinger for forebyggende beslutninger.',
        },
        {
          id: 'monitoring',
          title: 'Autonom overvåking',
          description:
            'Integrasjon av maskinvare og programvare for automatisert datainnsamling og kontinuerlig overvåking av oppdrettsmiljøet.',
        },
        {
          id: 'hardware',
          title: 'Maskinvareteknikk og robotikk',
          description:
            'Design og integrasjon av elektroniske systemer, robotikk og sensorer tilpasset akvakulturmiljøer.',
        },
        {
          id: 'software',
          title: 'Programvareutvikling',
          description:
            'Design av dataarkitekturer og grensesnitt for å integrere, håndtere og visualisere informasjon som støtter operativ og teknisk ledelse.',
        },
      ],
    },
    cycle: {
      title: 'Kontinuerlig forbedringssyklus',
      subtitle:
        'Fra data til beslutninger, og fra beslutninger til målbare resultater.',
      returnLabel: 'Tilbakemelding',
      outcomesHeading: 'Forventede resultater',
      steps: [
        {
          id: 'measure',
          label: 'Måle',
          description:
            'Innhente produksjons-, biologiske og miljødata.',
        },
        {
          id: 'analyze',
          label: 'Analysere',
          description:
            'Integrere data og identifisere mønstre.',
        },
        {
          id: 'anticipate',
          label: 'Forutsi',
          description:
            'Estimere utviklingen av variabler og forutse risikoer.',
        },
        {
          id: 'optimize',
          label: 'Optimalisere',
          description:
            'Anbefale justeringer og forebyggende tiltak.',
        },
        {
          id: 'verify',
          label: 'Verifisere',
          description:
            'Evaluere resultater og gi tilbakemelding til systemet.',
        },
      ],
      outcomes: [
        {
          id: 'economic',
          label: 'Økonomisk verdi',
          description: 'Produksjonseffektivitet, reduserte tap og lavere kostnader.',
        },
        {
          id: 'biological',
          label: 'Biologisk verdi',
          description: 'Fiskehelse og fiskevelferd.',
        },
        {
          id: 'environmental',
          label: 'Miljøverdi',
          description: 'Effektiv ressursbruk og mindre påvirkning på marine økosystemer.',
        },
      ],
    },
    solutions: {
      title: 'Løsninger',
      subtitle:
        'Vi ønsker å integrere våre teknologiske løsninger og produksjons-, biologiske og miljødata i ett samlet intelligenssystem for akvakultur for å forutse risikoer, optimalisere prosesser og forbedre beslutningstaking.',
      bannerAlt:
        'Laksestim som svømmer fritt over tang i klart, kaldt fjordvann.',
      statusLabel: 'Under utvikling',
      integratedSystem: {
        title: 'Integrert intelligenssystem for akvakultur',
        outcomes: [
          { id: 'economic', label: 'Økonomisk verdi' },
          { id: 'biological', label: 'Biologisk verdi' },
          { id: 'environmental', label: 'Miljøverdi' },
        ],
        core: [
          { id: 'analyze', label: 'Analysere' },
          { id: 'predict', label: 'Forutsi' },
          { id: 'decide', label: 'Støtte beslutninger' },
        ],
        inputs: [
          { id: 'caligus', title: 'Caligus-larver', subtitle: 'Overvåkingsnettverk' },
          { id: 'srs', title: 'SRS', subtitle: 'Overvåkingsnettverk' },
          { id: 'fines', title: 'Finpartikler og knuste pellets', subtitle: 'Fôrkvalitet' },
          { id: 'microalgae', title: 'FAN', subtitle: 'Overvåkingsnettverk' },
          { id: 'feeding', title: 'Smart fôring', subtitle: 'Fôringsatferd' },
        ],
      },
      items: [
        {
          id: 'caligus',
          index: '01',
          title: 'Caligus-larver',
          focus: 'Helseovervåking',
          description:
            'Autonomt og samtidig overvåkingsnettverk på tvers av flere oppdrettsanlegg for å kvantifisere konsentrasjon og fordeling av Caligus-larver i vannsøylen og forutse infeksjonsrisiko i regional skala.',
        },
        {
          id: 'srs',
          index: '02',
          title: 'SRS',
          focus: 'Biologisk forvaltning',
          description:
            'Autonomt og samtidig overvåkingsnettverk på tvers av flere oppdrettsanlegg, ved bruk av miljø-DNA-analyse (eDNA) i sjøvann og prediktive modeller for å vurdere SRS-risiko i regional skala.',
        },
        {
          id: 'fines',
          index: '03',
          title: 'Finpartikler og knuste pellets',
          focus: 'Fôrkvalitet',
          description:
            'Overvåking av pelletshastighet og -integritet for å optimalisere transporten og redusere nedbrytning av fôret.',
        },
        {
          id: 'microalgae',
          index: '04',
          title: 'FAN',
          focus: 'Miljøforebygging',
          description:
            'Autonomt og samtidig overvåkingsnettverk på tvers av flere oppdrettsanlegg for å identifisere, kvantifisere og vurdere fordelingen av mikroalger i vannsøylen og forutse risiko for skadelige algeoppblomstringer i regional skala.',
        },
        {
          id: 'feeding',
          index: '05',
          title: 'Smart fôring',
          focus: 'Operativ effektivitet',
          description:
            'System utviklet for å analysere fôringsatferd og miljøforhold for å støtte rettidige beslutninger om fôrtildeling.',
        },
      ],
    },
    contact: {
      title: 'Kontakt',
      subtitle:
        'La oss sammen utvikle løsninger for dine produksjons-, helse- og miljøutfordringer.',
      bgAlt: 'Rolig fjord ved daggry med stille vann og snødekte fjelltopper.',
      details: {
        emailLabel: 'Direkte e-post',
        locationLabel: 'Driftsbase',
        locationValue: 'Puerto Montt, Chile',
        scopeLabel: 'Fokus',
        scopeValue: 'Ingeniørkunst, datasyn og anvendt KI',
      },
      form: {
        nameLabel: 'Navn',
        namePlaceholder: 'Ditt navn',
        organizationLabel: 'Organisasjon',
        organizationPlaceholder: 'Selskap eller institusjon',
        emailLabel: 'E-post',
        emailPlaceholder: 'navn@selskap.no',
        topicLabel: 'Tema',
        topics: [
          { value: 'colaboracion', label: 'Teknisk samarbeid' },
          { value: 'soluciones', label: 'Forespørsel om løsninger under utvikling' },
          { value: 'ingenieria', label: 'Maskinvare, programvare eller KI' },
          { value: 'otro', label: 'Annen henvendelse' },
        ],
        messageLabel: 'Melding',
        messagePlaceholder: 'Beskriv kort utfordringen eller henvendelsen din.',
        submitButton: 'Klargjør melding',
        validationError: 'Fyll ut navn, e-post og melding.',
        invalidEmail: 'Skriv inn en gyldig e-postadresse.',
        privacyNote:
          'Dette er et statisk nettsted: meldingen formateres lokalt for å sendes via e-postprogrammet ditt eller kopieres.',
        preparedTitle: 'Meldingen er klar til sending',
        preparedDescription:
          'Ettersom nettstedet kjører uten backend-server eller database, kan du åpne e-postappen din ferdig utfylt eller kopiere teksten nedenfor.',
        openMailClient: 'Åpne e-postapp',
        copyMessage: 'Kopier tekst',
        copiedMessage: 'Kopiert',
        resetForm: 'Rediger melding',
        mailSubjectPrefix: 'AY TECH Netthenvendelse',
      },
    },
    footer: {
      tagline: 'Ingeniørkunst og kunstig intelligens anvendt på global akvakultur.',
      rights: '© 2026 AY TECH. Alle rettigheter forbeholdt.',
    },
  },
};
