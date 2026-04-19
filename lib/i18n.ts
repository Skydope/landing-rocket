export const locales = ['es', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'es'

export const translations = {
  es: {
    // Header
    nav: {
      features: 'Características',
      security: 'Seguridad',
      about: 'Sobre mí',
      docs: 'Documentación',
      changelog: 'Changelog',
      download: 'Descargar',
    },
    // Hero
    hero: {
      badge: 'Open Source & Seguro',
      title: 'La forma más fácil de actualizar tus apps en Windows',
      subtitle: 'Rocket Updater es una interfaz gráfica moderna para winget. Actualiza todas tus aplicaciones con un solo clic, sin comandos ni terminales.',
      cta: 'Descargar Gratis',
      ctaSecondary: 'Ver en GitHub',
      stats: {
        downloads: 'Descargas',
        apps: 'Apps soportadas',
        time: 'Tiempo promedio',
      },
    },
    // Problem/Solution
    problem: {
      badge: 'El problema',
      title: '¿Cansado de actualizar manualmente?',
      subtitle: 'Los métodos tradicionales son lentos y confusos',
      before: 'Antes',
      after: 'Ahora con Rocket',
      steps: {
        scan: 'Escanea tus apps',
        select: 'Selecciona actualizaciones',
        done: '¡Listo!',
      },
    },
    // Features
    features: {
      badge: 'Características',
      title: 'Todo lo que necesitas para mantener tu PC al día',
      subtitle: 'Potente, rápido y fácil de usar',
      items: {
        scan: {
          title: 'Escaneo automático',
          description: 'Detecta todas tus aplicaciones instaladas y encuentra actualizaciones disponibles.',
        },
        bulk: {
          title: 'Actualización masiva',
          description: 'Actualiza todas tus apps con un solo clic. Ahorra horas de trabajo manual.',
        },
        themes: {
          title: 'Temas personalizables',
          description: 'Modo oscuro, claro y más. Adapta la interfaz a tu gusto.',
        },
        notifications: {
          title: 'Notificaciones',
          description: 'Recibe alertas cuando haya actualizaciones importantes disponibles.',
        },
        security: {
          title: 'Seguridad integrada',
          description: 'Verificación de paquetes y fuentes confiables únicamente.',
        },
        opensource: {
          title: '100% Open Source',
          description: 'Código abierto y auditable. Sin telemetría ni tracking.',
        },
        search: {
          title: 'Búsqueda inteligente',
          description: 'Encuentra e instala nuevas aplicaciones desde el repositorio de winget.',
        },
        scheduled: {
          title: 'Actualizaciones programadas',
          description: 'Configura actualizaciones automáticas cuando no estés usando tu PC.',
        },
      },
    },
    // Security
    security: {
      badge: 'Seguridad first',
      title: 'Open source porque tu seguridad importa',
      subtitle: 'En un mundo de software propietario, elegimos la transparencia. Rocket Updater es 100% open source porque creemos que tienes derecho a saber exactamente qué ejecuta tu computadora.',
      viewPolicy: 'Ver política de seguridad',
      checklist: 'Security Checklist',
      checklistSubtitle: 'Medidas implementadas en Rocket Updater',
      items: {
        code: {
          title: 'Código abierto',
          description: 'Revisa cada línea de código en GitHub. Sin secretos.',
        },
        audit: {
          title: 'Auditable',
          description: 'Cualquier desarrollador puede auditar el código fuente.',
        },
        privacy: {
          title: 'Sin telemetría',
          description: 'No recolectamos datos. Tu privacidad es sagrada.',
        },
      },
    },
    // CTA
    cta: {
      title: '¿Listo para simplificar tus actualizaciones?',
      subtitle: 'Descarga Rocket Updater gratis y empieza a disfrutar de un Windows siempre actualizado.',
      installer: 'Descargar Instalador',
      portable: 'Versión Portable',
      version: 'Última versión',
    },
    // Footer
    footer: {
      product: 'Producto',
      resources: 'Recursos',
      legal: 'Legal',
      releases: 'Releases',
      documentation: 'Documentación',
      securityPolicy: 'Seguridad',
      contribute: 'Contribuir',
      license: 'Licencia MIT',
      privacy: 'Privacidad',
      tagline: 'Open source winget GUI',
      copyright: 'Hecho con amor por',
    },
    // About
    about: {
      title: 'Sobre mí',
      intro: {
        title: 'Hola, soy el creador de Rocket Updater',
        description: 'Soy un desarrollador apasionado por el software open source y la experiencia de usuario. Creé Rocket Updater porque creo que mantener tu PC actualizado no debería ser una tarea complicada.',
        motivation: 'Mi motivación es simple: hacer que la tecnología sea más accesible para todos. Windows tiene un excelente gestor de paquetes con winget, pero falta una interfaz amigable. Rocket Updater llena ese vacío.',
      },
      connect: 'Conecta conmigo',
      stats: {
        repos: 'Repositorios',
        followers: 'Seguidores',
        following: 'Siguiendo',
        memberSince: 'Miembro desde',
      },
    },
    // Changelog
    changelog: {
      title: 'Changelog',
      subtitle: 'Historial de versiones y actualizaciones de Rocket Updater',
      latest: 'Última versión',
      released: 'Publicado',
      viewOnGithub: 'Ver en GitHub',
      loading: 'Cargando releases...',
      error: 'Error al cargar releases',
    },
    // Screenshots
    screenshots: {
      badge: 'Capturas de pantalla',
      title: 'Mira Rocket Updater en acción',
      subtitle: 'Una interfaz moderna y limpia diseñada para Windows 11',
      items: {
        main: {
          title: 'Vista principal',
          description: 'Panel de control con todas tus aplicaciones y actualizaciones disponibles.',
        },
        progress: {
          title: 'Progreso de actualización',
          description: 'Seguimiento en tiempo real del progreso de cada actualización.',
        },
        settings: {
          title: 'Configuración',
          description: 'Personaliza temas, notificaciones y comportamiento de la app.',
        },
      },
    },
    // Comparison
    comparison: {
      badge: 'Comparativa',
      title: '¿Por qué elegir Rocket Updater?',
      subtitle: 'Compara las características con otras alternativas',
      features: {
        gui: 'Interfaz gráfica',
        opensource: 'Open Source',
        updates: 'Actualizaciones masivas',
        themes: 'Temas personalizables',
        portable: 'Versión portable',
        security: 'Seguridad Electron hardened',
        noTelemetry: 'Sin telemetría',
        lightweight: 'Liviano (<100MB)',
      },
      tools: {
        rocket: 'Rocket Updater',
        wingetui: 'WingetUI',
        cli: 'winget CLI',
        winstall: 'winstall.app',
      },
    },
  },
  en: {
    // Header
    nav: {
      features: 'Features',
      security: 'Security',
      about: 'About',
      docs: 'Documentation',
      changelog: 'Changelog',
      download: 'Download',
    },
    // Hero
    hero: {
      badge: 'Open Source & Secure',
      title: 'The easiest way to update your Windows apps',
      subtitle: 'Rocket Updater is a modern GUI for winget. Update all your applications with a single click, no commands or terminals needed.',
      cta: 'Download Free',
      ctaSecondary: 'View on GitHub',
      stats: {
        downloads: 'Downloads',
        apps: 'Supported apps',
        time: 'Average time',
      },
    },
    // Problem/Solution
    problem: {
      badge: 'The problem',
      title: 'Tired of manual updates?',
      subtitle: 'Traditional methods are slow and confusing',
      before: 'Before',
      after: 'Now with Rocket',
      steps: {
        scan: 'Scan your apps',
        select: 'Select updates',
        done: 'Done!',
      },
    },
    // Features
    features: {
      badge: 'Features',
      title: 'Everything you need to keep your PC up to date',
      subtitle: 'Powerful, fast and easy to use',
      items: {
        scan: {
          title: 'Automatic scanning',
          description: 'Detects all your installed applications and finds available updates.',
        },
        bulk: {
          title: 'Bulk updates',
          description: 'Update all your apps with a single click. Save hours of manual work.',
        },
        themes: {
          title: 'Customizable themes',
          description: 'Dark mode, light mode and more. Adapt the interface to your taste.',
        },
        notifications: {
          title: 'Notifications',
          description: 'Get alerts when important updates are available.',
        },
        security: {
          title: 'Built-in security',
          description: 'Package verification and trusted sources only.',
        },
        opensource: {
          title: '100% Open Source',
          description: 'Open and auditable code. No telemetry or tracking.',
        },
        search: {
          title: 'Smart search',
          description: 'Find and install new applications from the winget repository.',
        },
        scheduled: {
          title: 'Scheduled updates',
          description: 'Set up automatic updates when you\'re not using your PC.',
        },
      },
    },
    // Security
    security: {
      badge: 'Security first',
      title: 'Open source because your security matters',
      subtitle: 'In a world of proprietary software, we choose transparency. Rocket Updater is 100% open source because we believe you have the right to know exactly what runs on your computer.',
      viewPolicy: 'View security policy',
      checklist: 'Security Checklist',
      checklistSubtitle: 'Measures implemented in Rocket Updater',
      items: {
        code: {
          title: 'Open source',
          description: 'Review every line of code on GitHub. No secrets.',
        },
        audit: {
          title: 'Auditable',
          description: 'Any developer can audit the source code.',
        },
        privacy: {
          title: 'No telemetry',
          description: 'We don\'t collect data. Your privacy is sacred.',
        },
      },
    },
    // CTA
    cta: {
      title: 'Ready to simplify your updates?',
      subtitle: 'Download Rocket Updater for free and start enjoying an always up-to-date Windows.',
      installer: 'Download Installer',
      portable: 'Portable Version',
      version: 'Latest version',
    },
    // Footer
    footer: {
      product: 'Product',
      resources: 'Resources',
      legal: 'Legal',
      releases: 'Releases',
      documentation: 'Documentation',
      securityPolicy: 'Security',
      contribute: 'Contribute',
      license: 'MIT License',
      privacy: 'Privacy',
      tagline: 'Open source winget GUI',
      copyright: 'Made with love by',
    },
    // About
    about: {
      title: 'About',
      intro: {
        title: 'Hi, I\'m the creator of Rocket Updater',
        description: 'I\'m a developer passionate about open source software and user experience. I created Rocket Updater because I believe keeping your PC updated shouldn\'t be a complicated task.',
        motivation: 'My motivation is simple: make technology more accessible to everyone. Windows has an excellent package manager with winget, but lacks a friendly interface. Rocket Updater fills that gap.',
      },
      connect: 'Connect with me',
      stats: {
        repos: 'Repositories',
        followers: 'Followers',
        following: 'Following',
        memberSince: 'Member since',
      },
    },
    // Changelog
    changelog: {
      title: 'Changelog',
      subtitle: 'Version history and updates for Rocket Updater',
      latest: 'Latest version',
      released: 'Released',
      viewOnGithub: 'View on GitHub',
      loading: 'Loading releases...',
      error: 'Error loading releases',
    },
    // Screenshots
    screenshots: {
      badge: 'Screenshots',
      title: 'See Rocket Updater in action',
      subtitle: 'A modern and clean interface designed for Windows 11',
      items: {
        main: {
          title: 'Main view',
          description: 'Control panel with all your apps and available updates.',
        },
        progress: {
          title: 'Update progress',
          description: 'Real-time tracking of each update progress.',
        },
        settings: {
          title: 'Settings',
          description: 'Customize themes, notifications and app behavior.',
        },
      },
    },
    // Comparison
    comparison: {
      badge: 'Comparison',
      title: 'Why choose Rocket Updater?',
      subtitle: 'Compare features with other alternatives',
      features: {
        gui: 'Graphical interface',
        opensource: 'Open Source',
        updates: 'Bulk updates',
        themes: 'Customizable themes',
        portable: 'Portable version',
        security: 'Hardened Electron security',
        noTelemetry: 'No telemetry',
        lightweight: 'Lightweight (<100MB)',
      },
      tools: {
        rocket: 'Rocket Updater',
        wingetui: 'WingetUI',
        cli: 'winget CLI',
        winstall: 'winstall.app',
      },
    },
  },
} as const

export type TranslationKey = keyof typeof translations.es
