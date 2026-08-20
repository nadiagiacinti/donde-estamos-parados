// ─────────────────────────────────────────────────────────────
// Constantes del dominio — NO viven en la base de datos.
// Los 18 frentes y las 6 practice areas están tipados acá.
// ─────────────────────────────────────────────────────────────

export type AreaId =
  | "producto-demanda"
  | "experiencia-insights"
  | "ingenieria-arquitectura"
  | "identidad-crm"
  | "datos-ia"
  | "adopcion-valor";

export interface Area {
  id: AreaId;
  nombre: string;
  /** Color de acento por practice area. Se usa SOLO como barra/punto,
   *  nunca como fondo de tarjeta. */
  color: string;
}

export const AREAS: readonly Area[] = [
  { id: "producto-demanda", nombre: "Producto y demanda", color: "#2563eb" },
  { id: "experiencia-insights", nombre: "Experiencia e insights", color: "#7c3aed" },
  { id: "ingenieria-arquitectura", nombre: "Ingeniería y arquitectura", color: "#0891b2" },
  { id: "identidad-crm", nombre: "Identidad y CRM", color: "#d97706" },
  { id: "datos-ia", nombre: "Datos e IA", color: "#059669" },
  { id: "adopcion-valor", nombre: "Adopción y valor", color: "#db2777" },
] as const;

export type FrenteId =
  | "portafolio"
  | "product-management"
  | "procesos"
  | "ux-ui"
  | "research-insights"
  | "product-analytics"
  | "frontend"
  | "backend-apis"
  | "arquitectura"
  | "crm-cliente"
  | "identidad-digital"
  | "data-engineering"
  | "data-quality"
  | "bi-analitica"
  | "ia-ml"
  | "comunicacion"
  | "influencia-networking"
  | "soporte-digital";

export interface Frente {
  id: FrenteId;
  nombre: string;
  areaId: AreaId;
  descripcion: string;
  preguntaFiltro: string;
  /** Texto de ayuda que se muestra plegado bajo la pregunta filtro.
   *  NO son preguntas a responder una por una. Reproducidos literalmente. */
  ejemplos: string[];
}

export const FRENTES: readonly Frente[] = [
  {
    id: "portafolio",
    nombre: "Portafolio",
    areaId: "producto-demanda",
    descripcion:
      "Organiza el ingreso, evaluación y priorización de la demanda del negocio para asegurar que exista un único pipeline trazable y priorizado según capacidad y criterios comunes.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con intake de demanda, evaluación de iniciativas, priorización o gestión de capacidad?",
    ejemplos: [
      "¿Participás en la recepción o análisis inicial de nuevas demandas, pedidos o ideas del negocio?",
      "¿Evaluás si una demanda cumple criterios para ser aceptada o avanzar?",
      "¿Estimás iniciativas de manera preliminar o high level?",
      "¿Participás en la priorización de iniciativas según valor, urgencia, impacto, esfuerzo o capacidad?",
      "¿Gestionás o monitoreás capacidad comprometida de equipos, streams o frentes?",
      "¿Dás visibilidad del estado de iniciativas a las áreas solicitantes?",
      "¿Trabajás con un pipeline o backlog consolidado de demanda?",
    ],
  },
  {
    id: "product-management",
    nombre: "Product management",
    areaId: "producto-demanda",
    descripcion:
      "Define la estrategia del producto, traduce objetivos de negocio en roadmap y backlog, y da seguimiento a resultados, adopción e impacto.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con estrategia de producto, roadmap, backlog, definición de KPIs o decisiones de alcance?",
    ejemplos: [
      "¿Definís o contribuís a la estrategia de uno o más productos digitales?",
      "¿Traducís objetivos de negocio en roadmap o iniciativas de producto?",
      "¿Definís problemas, hipótesis o KPIs para nuevas iniciativas?",
      "¿Priorizás backlog de producto?",
      "¿Tomás decisiones sobre alcance y trade-offs con stakeholders?",
      "¿Hacés seguimiento de adopción, uso o impacto del producto luego del release?",
      "¿Sos responsable por resultados del producto y no sólo por su entrega?",
    ],
  },
  {
    id: "procesos",
    nombre: "Procesos",
    areaId: "producto-demanda",
    descripcion:
      "Analiza y rediseña procesos antes de digitalizarlos, midiendo la situación actual y definiendo mejoras, automatizaciones y resultados esperados.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con análisis de procesos, mapeo as-is/to-be, línea base o automatización?",
    ejemplos: [
      "¿Mapeás procesos actuales antes de proponer una digitalización o automatización?",
      "¿Analizás cómo funciona realmente un proceso en la operación diaria, más allá de lo documentado?",
      "¿Medís tiempos, esperas, retrabajos o costos de un proceso actual?",
      "¿Diseñás procesos objetivo o mejoras futuras (to-be)?",
      "¿Definís qué partes de un proceso conviene automatizar?",
      "¿Participás en pilotos o validaciones de nuevos procesos?",
      "¿Comparás resultados del proceso nuevo contra una línea base previa?",
    ],
  },
  {
    id: "ux-ui",
    nombre: "UX / UI",
    areaId: "experiencia-insights",
    descripcion:
      "Diseña la experiencia del usuario, los flujos, prototipos e interfaces, y mantiene estándares visuales, de usabilidad y accesibilidad.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con diseño de experiencia, user flows, wireframes, prototipos, interfaces o design system?",
    ejemplos: [
      "¿Diseñás flujos de usuario, wireframes, prototipos o interfaces?",
      "¿Definís cómo debería ser la experiencia del usuario en una solución digital?",
      "¿Trabajás con componentes reutilizables o design system?",
      "¿Definís criterios de usabilidad o accesibilidad?",
      "¿Acompañás a desarrollo para asegurar que lo implementado respete el diseño?",
      "¿Revisás prototipos o interfaces antes de salir a producción?",
      "¿Contribuís a mantener o evolucionar estándares visuales comunes?",
    ],
  },
  {
    id: "research-insights",
    nombre: "Research e insights",
    areaId: "experiencia-insights",
    descripcion:
      "Genera evidencia sobre necesidades, comportamientos y percepciones de usuarios, clientes o stakeholders para informar decisiones de producto y diseño.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con research de usuarios, voz del cliente, usabilidad, benchmark o generación de insights?",
    ejemplos: [
      "¿Realizás investigaciones para entender necesidades de usuarios, clientes, partners, fuerza de ventas o áreas internas?",
      "¿Hacés entrevistas, encuestas o investigación cualitativa con usuarios reales?",
      "¿Realizás test de usabilidad sobre prototipos o soluciones?",
      "¿Recogés y analizás voz del cliente o feedback comercial de forma continua?",
      "¿Hacés benchmark de mercado o análisis de competidores?",
      "¿Generás hallazgos que influyen en decisiones de producto, diseño o negocio?",
      "¿Participás antes de que se construya una solución para aportar evidencia?",
    ],
  },
  {
    id: "product-analytics",
    nombre: "Product analytics",
    areaId: "experiencia-insights",
    descripcion:
      "Mide el desempeño real del producto a través de métricas, eventos, funnels y experimentos para evaluar adopción, uso e impacto.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con métricas de producto, tracking, funnels, retención, análisis de uso o experimentación?",
    ejemplos: [
      "¿Definís métricas para medir uso, adopción o desempeño de un producto?",
      "¿Participás en la instrumentación de eventos o tracking dentro de un producto digital?",
      "¿Analizás funnels, retención o puntos de abandono de usuarios?",
      "¿Evaluás si un release o iniciativa cumplió sus KPIs?",
      "¿Diseñás o analizás experimentos o A/B tests?",
      "¿Generás lecturas de desempeño por release o funcionalidad?",
      "¿Usás datos cuantitativos para recomendar mejoras de producto?",
    ],
  },
  {
    id: "frontend",
    nombre: "Frontend",
    areaId: "ingenieria-arquitectura",
    descripcion:
      "Desarrolla las interfaces visibles para usuarios en web y mobile, cuidando diseño, accesibilidad, performance y reutilización de componentes.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con desarrollo frontend web o mobile, interfaces de usuario, componentes o accesibilidad visual?",
    ejemplos: [
      "¿Desarrollás interfaces que usan clientes, vendedores o usuarios internos?",
      "¿Trabajás en aplicaciones web, mobile o responsive?",
      "¿Implementás interfaces usando un design system?",
      "¿Te ocupás de performance del frontend?",
      "¿Trabajás temas de accesibilidad en la capa de interfaz?",
      "¿Desarrollás componentes reutilizables para frontend?",
      "¿Participás en la puesta en producción de interfaces visibles para el usuario?",
    ],
  },
  {
    id: "backend-apis",
    nombre: "Backend / APIs",
    areaId: "ingenieria-arquitectura",
    descripcion:
      "Construye la lógica de negocio, los servicios y las APIs reutilizables que soportan múltiples canales y productos.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con desarrollo backend, APIs, lógica de negocio, integraciones o servicios reutilizables?",
    ejemplos: [
      "¿Diseñás o desarrollás servicios backend o APIs?",
      "¿Implementás lógica de negocio del lado servidor?",
      "¿Definís contratos entre sistemas o interfaces de integración?",
      "¿Trabajás versionado de APIs o servicios?",
      "¿Te ocupás de seguridad o performance de servicios backend?",
      "¿Construís servicios reutilizables para distintos canales o productos?",
      "¿Documentás APIs o servicios para su consumo por otros equipos?",
    ],
  },
  {
    id: "arquitectura",
    nombre: "Arquitectura",
    areaId: "ingenieria-arquitectura",
    descripcion:
      "Toma decisiones tecnológicas estructurales, define estándares y stack de referencia, y visibiliza deuda técnica y capacidades compartidas.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con decisiones de arquitectura, stack tecnológico, estándares, deuda técnica o definición de plataformas compartidas?",
    ejemplos: [
      "¿Participás en decisiones estructurales sobre tecnologías o soluciones?",
      "¿Definís o recomendás stack tecnológico de referencia?",
      "¿Evaluás excepciones al stack o estándares definidos?",
      "¿Determinás qué capacidades deben ser compartidas y cuáles específicas de un producto?",
      "¿Documentás decisiones de arquitectura?",
      "¿Identificás y visibilizás deuda técnica?",
      "¿Llevás necesidades técnicas o deuda a espacios de priorización?",
    ],
  },
  {
    id: "crm-cliente",
    nombre: "CRM y cliente",
    areaId: "identidad-crm",
    descripcion:
      "Consolida una visión única del cliente y gestiona la relación comercial, integrando datos, contactos, oportunidades, casos e interacciones.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con customer 360, datos de cliente, segmentación, casos, oportunidades o trazabilidad comercial?",
    ejemplos: [
      "¿Trabajás con información de cliente consolidada desde múltiples fuentes?",
      "¿Participás en definir o mantener un modelo único de cliente o cuenta?",
      "¿Gestionás procesos o herramientas relacionadas con contactos, oportunidades o casos?",
      "¿Trabajás con segmentación de clientes?",
      "¿Analizás o mantenés trazabilidad de interacciones comerciales con clientes?",
      "¿Integrás información de cliente con identidad digital u otros sistemas?",
      "¿Buscás que distintas soluciones consuman una única versión del cliente?",
    ],
  },
  {
    id: "identidad-digital",
    nombre: "Identidad digital",
    areaId: "identidad-crm",
    descripcion:
      "Gestiona el acceso al ecosistema digital: registro, login, permisos, SSO, seguridad y un identificador único por persona.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con login, registro, SSO, permisos, autenticación o gestión de identidades?",
    ejemplos: [
      "¿Trabajás en procesos de registro, login o recuperación de acceso?",
      "¿Participás en soluciones de single sign-on entre productos o sistemas?",
      "¿Definís o administrás permisos, perfiles o autorizaciones?",
      "¿Trabajás en mecanismos de autenticación reforzada, como segundo factor?",
      "¿Participás en prevención de fraude o seguridad del acceso?",
      "¿Gestionás identidades de clientes, partners o fuerza de ventas?",
      "¿Contribuís a una identidad única por persona a través de distintos sistemas?",
    ],
  },
  {
    id: "data-engineering",
    nombre: "Data engineering",
    areaId: "datos-ia",
    descripcion:
      "Mueve, transforma y modela datos para que estén disponibles y certificados para consumo analítico, de producto o de IA.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con pipelines de datos, modelado, lakehouse, datasets o disponibilización de datos?",
    ejemplos: [
      "¿Desarrollás o mantenés pipelines de ingesta de datos?",
      "¿Modelás datos para que puedan ser consumidos por otras áreas o productos?",
      "¿Trabajás con lakehouse, data lake, data warehouse o capas semánticas?",
      "¿Preparás datasets listos para consumo con dueño definido?",
      "¿Habilitás disponibilidad de datos para analítica, producto o IA?",
      "¿Asegurás estructura y trazabilidad de los datos que se publican?",
      "¿Tu trabajo apunta a generar datasets certificados más que reportes finales?",
    ],
  },
  {
    id: "data-quality",
    nombre: "Data quality",
    areaId: "datos-ia",
    descripcion:
      "Asegura la confiabilidad del dato mediante reglas, monitoreo, linaje y definiciones comunes de métricas de negocio.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con calidad de datos, monitoreo, alertas, linaje o definiciones de métricas?",
    ejemplos: [
      "¿Definís reglas o controles de calidad de datos?",
      "¿Monitoreás calidad de datos con alertas o tableros?",
      "¿Trabajás con linaje de datos para entender origen y cambios?",
      "¿Ayudás a definir métricas de negocio de manera única y consistente?",
      "¿Validás si un dato existe y es confiable durante etapas de discovery o diseño?",
      "¿Clasificás o comunicás niveles de confiabilidad por dominio de datos?",
      "¿Intervenís cuando se detectan problemas de calidad de datos?",
    ],
  },
  {
    id: "bi-analitica",
    nombre: "BI y analítica",
    areaId: "datos-ia",
    descripcion:
      "Genera reportes y dashboards para consumo interno sobre modelos gobernados, promoviendo autoservicio y consolidación de información.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con dashboards, reportes, KPIs, autoservicio analítico o consolidación de tableros?",
    ejemplos: [
      "¿Desarrollás reportes o dashboards para consumo interno?",
      "¿Construís o mantenés indicadores de negocio?",
      "¿Trabajás sobre modelos de datos certificados o gobernados?",
      "¿Atendés pedidos generales de reporting de distintas áreas?",
      "¿Consolidás, simplificás o retirás reportes que ya no se usan?",
      "¿Promovés autoservicio para que las áreas consulten datos por sí mismas?",
      "¿Diseñás tableros orientados al seguimiento de KPIs?",
    ],
  },
  {
    id: "ia-ml",
    nombre: "IA y ML",
    areaId: "datos-ia",
    descripcion:
      "Diseña y opera soluciones de inteligencia artificial y machine learning con criterios de evaluación, control, trazabilidad y reutilización.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con IA, machine learning, GenAI, automatización inteligente, guardrails o monitoreo de modelos?",
    ejemplos: [
      "¿Diseñás o implementás soluciones de IA o machine learning?",
      "¿Trabajás en automatización con extracción, clasificación o control por excepción?",
      "¿Definís guardrails o criterios de uso seguro para soluciones de IA?",
      "¿Participás en evaluación o monitoreo continuo de modelos en producción?",
      "¿Trabajás con agentes, umbrales de confianza o derivación a humanos?",
      "¿Medís desempeño, trazabilidad o costo por transacción de soluciones de IA?",
      "¿Desarrollás patrones reutilizables en lugar de pilotos aislados?",
    ],
  },
  {
    id: "comunicacion",
    nombre: "Comunicación",
    areaId: "adopcion-valor",
    descripcion:
      "Gestiona notificaciones, campañas y comunicaciones del ecosistema, incluyendo canales, plantillas, frecuencia, consentimientos y segmentación.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con notificaciones, campañas, emails, push, plantillas o gestión de comunicaciones?",
    ejemplos: [
      "¿Trabajás en notificaciones, emails, push o campañas para clientes, vendedores o usuarios internos?",
      "¿Definís plantillas o estándares de comunicación?",
      "¿Gestionás frecuencia o reglas de envío de comunicaciones?",
      "¿Trabajás con consentimiento y preferencias de contacto?",
      "¿Coordinás mensajes con otros equipos que también se comunican con esos usuarios?",
      "¿Participás en un motor o canal común de mensajería?",
      "¿Diseñás o gestionás campañas segmentadas?",
    ],
  },
  {
    id: "influencia-networking",
    nombre: "Influencia y networking",
    areaId: "adopcion-valor",
    descripcion:
      "Construye relaciones, sponsors y acuerdos entre áreas para facilitar la transformación, la alineación y el avance de iniciativas.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con networking interno, gestión de stakeholders, sponsors, acuerdos entre áreas o visibilidad de iniciativas?",
    ejemplos: [
      "¿Construís relaciones con referentes o sponsors de distintas áreas?",
      "¿Gestionás vínculos con áreas corporativas o equipos globales?",
      "¿Participás en reuniones de alineación con stakeholders clave?",
      "¿Buscás acuerdos entre equipos para habilitar iniciativas o cambios?",
      "¿Organizás demos, avances o espacios de visibilidad de proyectos?",
      "¿Tu rol requiere generar alianzas antes de que surja una necesidad puntual?",
      "¿Destrabás iniciativas a través de influencia y coordinación más que por autoridad formal?",
    ],
  },
  {
    id: "soporte-digital",
    nombre: "Soporte digital",
    areaId: "adopcion-valor",
    descripcion:
      "Resuelve y previene problemas de usuarios mediante soporte, autoservicio, escalamiento, IA para atención inicial y análisis de motivos de contacto.",
    preguntaFiltro:
      "¿Realizás tareas relacionadas con soporte digital, atención a usuarios, mesa L1-L3, autoservicio, incidentes o IA para soporte?",
    ejemplos: [
      "¿Participás en atención o soporte a usuarios de soluciones digitales?",
      "¿Trabajás en autoservicio, centro de ayuda o mecanismos para reducir contactos?",
      "¿Usás IA para atención inicial, clasificación o sugerencia de respuestas?",
      "¿Definís criterios de escalamiento entre L1, L2 y L3?",
      "¿Gestionás o analizás incidentes y problemas recurrentes?",
      "¿Agrupás motivos de contacto para retroalimentar backlog o mejoras?",
      "¿Medís reducción de tasa de contacto o mejora en resolución?",
    ],
  },
] as const;

// ─────────────────────────────────────────────────────────────
// Contractors — FTE externos por frente.
// No responden la encuesta pero suman a la capacidad del frente.
// TODO: confirmar estos números.
// ─────────────────────────────────────────────────────────────

export const CONTRACTORS: Record<FrenteId, number> = {
  portafolio: 0,
  "product-management": 1,
  procesos: 0,
  "ux-ui": 1,
  "research-insights": 0,
  "product-analytics": 0,
  frontend: 2,
  "backend-apis": 2,
  arquitectura: 2,
  "crm-cliente": 1,
  "identidad-digital": 0,
  "data-engineering": 6,
  "data-quality": 0,
  "bi-analitica": 11,
  "ia-ml": 4,
  comunicacion: 0,
  "influencia-networking": 0,
  "soporte-digital": 0,
};

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

export function getArea(id: AreaId): Area | undefined {
  return AREAS.find((a) => a.id === id);
}

export function getFrente(id: FrenteId): Frente | undefined {
  return FRENTES.find((f) => f.id === id);
}

export function frentesPorArea(areaId: AreaId): Frente[] {
  return FRENTES.filter((f) => f.areaId === areaId);
}

export const FRENTE_IDS: FrenteId[] = FRENTES.map((f) => f.id);
