// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-inicio",
    title: "Inicio",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-proyectos",
          title: "Proyectos",
          description: "Explora proyectos de Smart Farming, investigación aplicada, proyectos personales y código público.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-investigación",
          title: "Investigación",
          description: "Publicaciones, revisiones y trabajos en preparación.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "Notas de trabajo, materiales de estudio y artículos.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-repositorios",
          title: "Repositorios",
          description: "Código de investigación, cuadernos de análisis y referencias técnicas.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Experiencia profesional, formación y proyectos de Roger Mesén Delgado.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-recursos",
          title: "Recursos",
          description: "Materiales y referencias para aprender SIG, análisis de datos y agricultura de precisión.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-contacto",
          title: "Contacto",
          description: "Roger Mesén Delgado · Costa Rica",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "post-resumen-completo-vectores-y-matrices",
      
        title: "Resumen Completo Vectores y Matrices",
      
      description: "Un resumen claro y conciso sobre definiciones, operaciones y propiedades fundamentales de vectores y matrices, ideal para estudiar.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/Resumen-Completo-Vectores-Matrices/";
        
      },
    },{id: "post-reunion-de-usuarios-esri-geotecnologías-roger-mesen-fresh-del-monte",
      
        title: "Reunion de Usuarios Esri - Geotecnologías / Roger Mesen - Fresh Del Monte...",
      
      description: "Roger Mesen from Fresh Del Monte’s Smart Farming office (Pindeco Division) explained how replacing paper-based forms with digital solutions has boosted efficiency, reduced errors, and sped up decision-making. By training local team leaders to create and manage digital forms themselves, they cut back on paper usage, minimized manual data entry, and saved about two hours of work daily. This shift also supports broader precision agriculture goals, as real-time data, drone imagery, and sensor information help make farming operations more informed and cost-effective.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/SmartFarming/";
        
      },
    },{id: "books-tecnofeudalismo-el-sigiloso-sucesor-del-capitalismo",
          title: 'Tecnofeudalismo: el sigiloso sucesor del capitalismo',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Tecno-Feudalismo/";
            },},{id: "news-formación-en-técnicas-y-herramientas-para-la-gerencia-de-proyectos-gp-0204-del-tec-con-énfasis-en-programación-seguimiento-y-análisis-de-redes",
          title: 'Formación en Técnicas y Herramientas para la Gerencia de Proyectos (GP-0204) del TEC,...',
          description: "",
          section: "News",},{id: "news-actualicé-el-portafolio-con-fichas-y-estados-de-proyectos-y-avances-de-investigación",
          title: 'Actualicé el portafolio con fichas y estados de proyectos y avances de investigación....',
          description: "",
          section: "News",},{id: "projects-aptitud-territorial-para-el-cultivo-de-piña-en-brasil",
          title: 'Aptitud territorial para el cultivo de piña en Brasil',
          description: "Evaluación multicriterio en el corredor Salvador–João Pessoa.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/aptitud-pina-brasil/";
            },},{id: "projects-cartografía-agrícola-con-drones",
          title: 'Cartografía agrícola con drones',
          description: "Fotogrametría para actualizar la cartografía agrícola y apoyar la planificación de campo.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cartografia-drones/";
            },},{id: "projects-clasificación-satelital-de-piña-en-costa-rica-y-nicaragua",
          title: 'Clasificación satelital de piña en Costa Rica y Nicaragua',
          description: "Evaluación de un modelo para identificar plantaciones de piña en dos contextos geográficos.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/clasificacion-pina-centroamerica/";
            },},{id: "projects-clasificación-satelital-de-plantaciones-de-piña",
          title: 'Clasificación satelital de plantaciones de piña',
          description: "Cartografía satelital de plantaciones costarricenses entre 2020 y 2023.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/clasificacion-satelital-pina/";
            },},{id: "projects-clima-y-calidad-de-la-piña",
          title: 'Clima y calidad de la piña',
          description: "Análisis de señales meteorológicas asociadas con la translucidez de la fruta.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/clima-calidad-pina/";
            },},{id: "projects-integración-de-datos-agrícolas",
          title: 'Integración de datos agrícolas',
          description: "Captura en campo e integración de observaciones meteorológicas para análisis y seguimiento.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/datos-agricolas/";
            },},{id: "projects-detección-multiespectral-de-piña",
          title: 'Detección multiespectral de piña',
          description: "Flujo de referencia para detectar y contar frutos en imágenes de dron.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/deteccion-multiespectral-pina/";
            },},{id: "projects-indicadores-económicos-de-costa-rica",
          title: 'Indicadores económicos de Costa Rica',
          description: "Exploración de datos económicos por cantón y provincia.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/economia-territorial-cr/";
            },},{id: "projects-aptitud-agroclimática-de-la-piña-en-costa-rica",
          title: 'Aptitud agroclimática de la piña en Costa Rica',
          description: "Tesis de Geografía sobre aptitud del cultivo y escenarios climáticos futuros.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/geografia-pina-costa-rica/";
            },},{id: "projects-gestión-de-proyectos-de-smart-farming",
          title: 'Gestión de proyectos de Smart Farming',
          description: "Investigación aplicada para diseñar una metodología de gestión de proyectos en agricultura.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/madurez-smart-farming/";
            },},{id: "projects-producción-de-material-de-siembra-en-piña",
          title: 'Producción de material de siembra en piña',
          description: "Análisis de los factores asociados con la disponibilidad de material de siembra.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/material-siembra-pina/";
            },},{id: "projects-monitoreo-de-cortes-eléctricos-en-buenos-aires",
          title: 'Monitoreo de cortes eléctricos en Buenos Aires',
          description: "Registro y análisis de interrupciones del servicio eléctrico en Buenos Aires, Puntarenas.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/monitoreo-cortes-electricos/";
            },},{id: "projects-monitoreo-de-floración-prematura-en-piña",
          title: 'Monitoreo de floración prematura en piña',
          description: "Diseño de un monitoreo multitemporal con imágenes de dron.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/monitoreo-floracion-pina/";
            },},{id: "projects-portafolio-profesional-y-documentación-técnica",
          title: 'Portafolio profesional y documentación técnica',
          description: "Sitio personal para documentar proyectos, investigación y recursos técnicos.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/portafolio-profesional/";
            },},{id: "projects-escenarios-de-producción-de-piña",
          title: 'Escenarios de producción de piña',
          description: "Proyecciones de producción a partir de área, rendimiento y condiciones climáticas.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pronostico-produccion-pina/";
            },},{id: "projects-redes-urbanas-de-capitales-latinoamericanas",
          title: 'Redes urbanas de capitales latinoamericanas',
          description: "Comparación de la estructura vial y el acceso a equipamientos en capitales de América Latina.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/redes-urbanas-capitales/";
            },},{id: "projects-revisión-sistemática-sobre-adopción-de-ia-en-la-agroindustria",
          title: 'Revisión sistemática sobre adopción de IA en la agroindustria',
          description: "Flujo en Python para revisión sistemática, bibliometría y síntesis temática.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/revision-adopcion-ia/";
            },},{id: "projects-trazabilidad-de-cajones-con-rfid",
          title: 'Trazabilidad de cajones con RFID',
          description: "Evaluación de lectura RFID durante el pesaje en empacadora.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/trazabilidad-rfid/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%65%73%65%6E%64%65%6C%67%61%64%6F@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/rmesend", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/rogermesendelgado", "_blank");
        },
      },{
        id: 'social-medium',
        title: 'Medium',
        section: 'Socials',
        handler: () => {
          window.open("https://medium.com/@rmesend", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
