export interface Position {
  role: string;
  period?: string;
  points: string[];
  technologies?: string[];
}

export interface Experience {
  title: string;
  company: string;
  positions: Position[];
  icon: string;
  iconBg: string;
  date: string;
  technologies?: string[];
}

export const experiences: Experience[] = [
  {
    title: "Programador RPA",
    company: "Grupo Farinter",
    positions: [
      {
        role: "Desarrollador RPA & Data Engineer",
        period: "Noviembre 2025 - Actualidad",
        points: [
          "Reduje un 94% los falsos positivos del control de cumplimiento de la cartera de crédito, desarrollando el RPA que la evalúa contra listas restrictivas internacionales (OFAC, ONU, PEP) con matching difuso, sin perder un solo verdadero positivo. Entregado con ciclo SDD completo y TDD estricto, y validado y cerrado por el área de Cumplimiento.",
          "Convertí la operación de la infraestructura de producción —orquestación, consultas a bases de datos, archivos y despliegues— en algo que se maneja desde un asistente de IA, construyendo un fleet de 6 servidores MCP (Model Context Protocol) propios con 304 consultas parametrizadas. Endurecidos con validador SQL read-only, confirmación de dos pasos para mutaciones, políticas de blast-radius y OAuth2; optimización de tokens (~10-20x) y auditoría adversarial multiagente.",
          "Reduje un forecast mensual de demanda (~23,000 series) de 13.9 horas (la corrida secuencial se cortaba contra el límite de 12 h) a ~61 minutos en producción, paralelizando el loop por serie con ProcessPoolExecutor (poda de series muertas, output byte-idéntico y determinista) bajo TDD estricto y sin dependencias nuevas.",
          "Recuperé la carga diaria de facturación de SAP, caída 8 días por una clave duplicada que generó el cierre mensual: reescribí el join sin perder claves, lo llevé a producción y la recuperación reconstruyó 6,666 pedidos sin error; después cerré la pérdida de documentos borrados en el resumen, con 0 filas huérfanas.",
          "Frené la pérdida de datos de una tabla de clientes que cada recarga completa achicaba (ya había perdido el 21% de sus filas): pasé la carga a MERGE incremental, validada en QA y en producción sin perder una fila, después de retirar un índice único que habría roto el primer MERGE, algo que reproduje antes en local.",
          "Entregué a Cuentas por Cobrar un reporte propio del estado de cada factura de aseguradoras (Anulada, Cancelada o Pendiente) sin esperar un cambio del proveedor: carga incremental en dbt con unit tests, reglas confirmadas por el negocio y tablero de Power BI con refresco diario; cuadra con el sistema de facturación a 4 decimales.",
          "Triagé las alertas de producción de un día coordinando 7 investigadores de IA de solo lectura en paralelo y 5 escritores en worktrees aislados: 6 PRs con TDD en producción en 4 días, entre ellos uno que evita que un timeout tras ~3 horas de scraping relance toda la extracción.",
          "Puse en producción un robot (Dagster + Playwright) que refresca los mosaicos de 15 tableros de Power BI en cuanto termina el cubo de ventas, en reemplazo de una VM, con reintento acotado; antes eliminé sus falsos fallos, que marcaban como no actualizados 279 de 281 mosaicos ya refrescados.",
          "Corregí que los archivos tardíos de la conciliación de tarjetas nunca se cargaran: un sensor por archivo pide la partición de cada archivo nuevo, y recargué sin duplicados lo que se había perdido, hasta 4 meses de un mismo origen.",
          "Puse en producción el monitor de precios de El Salvador, que meses antes se había descartado como inviable: mostré con datos que la cobertura real alcanzaba, construí un motor de homologación de productos entre catálogos (bloqueo por similitud de texto + scoring difuso) con TDD estricto, y entregué el tablero Power BI correspondiente.",
          "Descubrí una clase de defecto silencioso en los stored procedures de carga: cambios ya revisados y mergeados en el repositorio nunca llegaban a aplicarse en el motor de base de datos. Lo detecté con una auditoría forense sobre 128 procedimientos en producción y construí un detector de deriva de definición (Dagster) que corre en producción.",
          "Corregí en producción un defecto de stored procedure que multiplicaba por 100 un valor de impuesto en más de 1.2 millones de filas de precios, junto con una ventana de recarga que perdía registros tardíos; aplicado con snapshot previo y backfill reversible por lotes (SQL Server, T-SQL, Dagster).",
          "Encontré 81 modelos dbt con una configuración inválida que el motor degradaba en silencio a modo 'ignorar cambios', descartando columnas nuevas mientras las corridas quedaban en verde; lo probé con un experimento de control y lo corregí en producción.",
          "Apliqué Agentic AI e IA generativa (LLMs) con orquestación de sub-agents, Anthropic Agent Skills (SKILL.md), slash commands y hooks sobre Claude Code, Codex CLI y OpenCode, bajo metodología SDD y TDD estricto, aplicando Prompt Engineering para acelerar entregas.",
          "Construí un dashboard full-stack en Python (Reflex) de inteligencia competitiva de precios con 10 vistas analíticas: detecta erosión de margen a 12 meses (histórico SCD2), clasifica la causa raíz, simula precios sugeridos e incluye homologación con checks de data quality. Lo refactoricé de mono-país a multi-país, puse un segundo país en producción y lo llevé al dominio corporativo con credenciales en HashiCorp Vault y un frontend estático servido por nginx. 2,135 tests y CI/CD.",
          "Construí un pipeline de Power BI as Code (PBIR/TMDL) con validador propio (bind-check contra los schemas oficiales) y CI en GitHub Actions, un validador que bloquea publicaciones con metadatos incorrectos (workspace, etiquetas de marca, origen del gateway), y un sistema de verificación agéntica: un watcher en RDP que ante cada push valida, recarga y toma screenshot para que la IA verifique el render real del tablero.",
          "Automaticé conciliaciones bancarias y transaccionales con pipelines ETL en Dagster sobre SMB y SQL Server, con detección automática de archivos nuevos mediante file sensors y carga incremental, más una integración contra la API REST H2H de pagos masivos de un banco (OAuth2 con credenciales en HashiCorp Vault).",
          "Construí un sistema autónomo de monitoreo (watchdog) que detecta pipelines pegados comparando tiempos contra baselines aprendidos de 100+ ejecuciones, cancela y re-lanza automáticamente, y notifica vía Telegram en tiempo real como servicio systemd.",
          "Eliminé el ruido de las alertas de fallos rediseñando cómo se disparan: en vez de avisar al instante, el incidente se encola en PostgreSQL y solo escala a email y Discord si el proceso no se recuperó solo dentro de un plazo configurable. Los fallos transitorios que el orquestador reintenta y resuelve dejaron de despertar a nadie.",
          "Cerré un hueco estructural de calidad de datos: existían decenas de asset checks pero nada escuchaba sus eventos, así que construí un sensor genérico de AssetCheckEvaluation que notifica solo los errores a Discord, Telegram y email con deduplicación por cursor y avisos de recuperación.",
          "Diagnostiqué y corregí una cadena de tres fallos silenciosos en un bot de alertas productivo (crash loop por entrypoint incorrecto, credencial tipada que el driver no aceptaba y schema nunca creado en el entorno), agregando auto-bootstrap idempotente y reemplazando los except silenciosos por logging visible.",
          "Implementé sensores de ingesta SFTP con validación de archivos y particiones dinámicas, más detección de bloqueos de stored procedures críticos con instrumentación de procesos lentos y alertado multicanal.",
          "Construí hvault, un servicio en Rust puro (CLI + daemon) que sincroniza certificados TLS entre nodos usando HashiCorp Vault (KV-v2), con hot-reload atómico, validación x509 sin OpenSSL y UI de administración en Leptos/WASM con OIDC.",
          "Construí scrapers para la extracción diaria automatizada en Dagster, con desencriptación de datos y rotación de proxies/TOR para evadir rate limiting.",
        ],
        technologies: [
          "Python",
          "Dagster",
          "SQL Server",
          "T-SQL",
          "DWH",
          "PostgreSQL",
          "MCP Servers",
          "GraphQL",
          "Docker",
          "GitHub Actions",
          "dbt",
          "Polars",
          "Power BI",
          "Playwright",
          "SSAS",
          "pytest",
          "TDD",
          "SDD",
          "Reflex",
          "Rust",
          "HashiCorp Vault",
          "Power BI as Code",
          "Claude Code",
          "Agentic AI",
          "Anthropic API",
          "Prompt Engineering",
          "SFTP",
          "Telegram Bot",
          "SMB/CIFS",
          "Leptos",
          "Dokploy",
          "Data Quality",
        ],
      },
    ],
    icon: "/icon/empresas/grupo-farinter.png",
    iconBg: "#FFFFFF",
    date: "2025 Noviembre - Actualidad",
  },
  {
    title: "Desarrollador de software",
    company: "Analiza Laboratorios Clínicos",
    positions: [
      {
        role: "DevOps & Infrastructure Engineer | Implementación Proxy Corporativo con VPN",
        period: "Octubre 2025",
        points: [
          "Cree un servidor proxy con Docker que centraliza el acceso VPN, reduciendo la gestión de 30+ equipos a 1 servidor y eliminando configuraciones individuales.",
          "Automaticé proceso de construcción con script bash, reduciendo tiempo de setup de 30 minutos a 3 minutos con validación automática de dependencias.",
          "Implementé sistema de whitelist con Squid ACLs y configuré privilegios de red avanzados para operación segura de OpenVPN en contenedores.",
        ],
        technologies: [
          "Docker",
          "Squid Proxy",
          "OpenVPN",
          "Linux Networking",
          "Bash Scripting",
        ],
      },
      {
        role: "Backend Developer | Migración CRM Bacteriología",
        period: "Junio - Julio 2025",
        points: [
          "Automaticé integración VITEK-CRM con FastAPI, eliminando ingreso manual de resultados de cultivos bacteriológicos en producción.",
          "Implementé sistema de trazabilidad de protocolos médicos ASTM/HL7 con reintentos automáticos y logging para comunicación con equipos de laboratorio.",
          "Desarrollé API RESTful gestionando catálogos de 7,429 microorganismos y 278 antibióticos con relaciones complejas y validación de estados.",
        ],
        technologies: [
          "Python",
          "FastAPI",
          "SQLModel",
          "PostgreSQL",
          "RabbitMQ",
          "Protocolos ASTM/HL7",
          "Docker",
          "Swagger",
        ],
      },
    ],
    icon: "/icon/empresas/analiza.png",
    iconBg: "#FFFFFF",
    date: "2025 Marzo - 2025 Octubre",
  },
  {
    title: "Practicante Ingeniería de Sistemas",
    company: "GuabaBIT",
    positions: [
      {
        role: "QA & Backend Developer",
        period: "Octubre 2024 - Marzo 2025",
        points: [
          "Diseñé la documentación técnica de la arquitectura completa para un sistema de pagos comunitarios con NestJS, DynamoDB y servicios AWS (S3, SNS).",
          "Implementé pruebas automatizadas end-to-end con Playwright para flujos críticos (login, formularios, gestión de cotizaciones, handshake) y testing de API con Postman/Apidog, reportando bugs críticos con reproducciones precisas.",
        ],
        technologies: [
          "Node.js",
          "TypeScript",
          "NestJS",
          "DynamoDB",
          "AWS S3",
          "AWS SNS",
          "Playwright",
          "Postman",
          "Apidog",
        ],
      },
    ],
    icon: "/icon/empresas/guaba-bit.png",
    iconBg: "#383E56",
    date: "2024 Octubre - 2025 Marzo",
  },
];
