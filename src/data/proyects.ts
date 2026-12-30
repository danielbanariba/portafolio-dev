export const projects = [
  {
    title: "Portafolio de Artes Visuales — Quince salas que se abren con la carrera",
    imageUrl: "/project/artes-visuales/tarjeta.jpg",
    description:
      "Portafolio para la licenciatura en Artes Visuales de la UNAH, con 15 salas, una por disciplina del plan de estudios. Cada sala está cerrada con candado hasta que tenga obra terminada de sus clases; mientras tanto dice qué va a guardar, qué clases la abren y muestra una obra histórica acreditada. La portada es una galería blanca que, al pasar el mouse o al bajar, recorre el mundo de cada disciplina, y cada sala entra con su propia animación: Fotografía se revela bajo la luz roja, Grabado se imprime en dos tintas, Video arte se enciende como un televisor de tubo. Los encargos están abiertos desde ya, en español e inglés.",
    technologies: ["Astro", "TypeScript", "CSS", "SVG", "Vitest", "Caddy", "Cloudflare Tunnel"],
    documentacionUrl: "/artes-visuales",
    projectUrl: "https://arte.danielbanariba.com",
  },
  {
    title: "Mallas UNAH — Mapas interactivos de los planes de estudio",
    imageUrl: "/project/mallas-unah/tarjeta.jpg",
    description:
      "Sitio con el plan de estudios de 89 carreras de la UNAH como mapa interactivo. El estudiante marca lo que aprobó y ve qué puede matricular, qué desbloquea cada clase y cuál es su cadena de requisitos más larga. Un marcador lee el historial académico del Portal Estudiantil dentro del navegador, llena las optativas por campo y propone posibles equivalencias entre carreras, sin cuentas ni contraseñas. Los datos salen de los folletos PDF oficiales, con un lector propio en Python que reporta lo dudoso en vez de adivinarlo.",
    technologies: ["Python", "PyMuPDF", "SQLite", "JavaScript", "SVG", "Caddy", "Cloudflare Tunnel"],
    documentacionUrl: "/mallas-unah",
    projectUrl: "https://mallas.danielbanariba.com",
  },
  {
    title: "Esperando Las Lluvias — Videoclip animado en producción",
    imageUrl: "/project/esperando-las-lluvias/tarjeta.jpg",
    description:
      "Videoclip animado de 7 minutos y 38 segundos para la canción «Esperando Las Lluvias» de la banda Delirium, en producción. Película híbrida entre dibujo y 3D hecha en Blender, con un campesino hondureño como protagonista. La página reúne la propuesta con misión y visión, el guion visual por actos, 19 storyboards, cómo se hace (referencias reales, poses junto a sus fotos, ángulos de cámara y mapas con medidas) y las bases del proyecto: mundo, personajes, aspecto, técnica, proceso de aprobación, estado y créditos, con el animatic completo en video. De 133 planos, 74 tienen cuadros de borrador y ninguno está en calidad final.",
    technologies: ["Blender", "EEVEE", "Rigify", "Python", "Animación 2D/3D"],
    documentacionUrl: "/esperando-las-lluvias",
  },
  {
    title: "Brutal Ink — Tienda de camisetas con pedidos por WhatsApp",
    imageUrl: "/project/brutal-ink-2026.jpg",
    description:
      "Tienda en línea de una marca hondureña de camisetas, sin servidor ni pasarela de pago: el pedido sale por WhatsApp. Catálogo por temas con color y talla según existencias, carrito guardado en el navegador y accesorios para juegos de cartas. El mensaje lleva un solo enlace a una página con la foto de cada producto, y el nombre de quien compra viaja en el fragmento de la dirección, que nunca llega al servidor. Sugerencias con su motivo a la vista y envío gratis desde L 1,000, sin cuentas regresivas ni avisos de poco stock.",
    technologies: ["Astro", "TypeScript", "CSS", "Vitest", "WhatsApp"],
    documentacionUrl: "/brutal-ink",
    projectUrl: "https://brutal-ink.danielbanariba.com",
  },
  {
    title: "FUNDAMUVI — Sitio web de una fundación de música",
    imageUrl: "/project/fundamuvi-2026.jpg",
    description:
      "Sitio web de una fundación de música de Tegucigalpa que da clases gratis, hecho a partir de mi propio boceto dibujado a mano. Sitio estático en español e inglés, con 20 páginas: línea de tiempo, estadísticas con contadores, galería con visor, diálogo de donación, mapa, formulario de contacto, blog y una página por instrumento. Funciona sin JavaScript, con teclado y con movimiento reducido.",
    technologies: ["Astro", "CSS", "MDX", "TypeScript", "Netlify Forms", "Accesibilidad"],
    documentacionUrl: "/fundamuvi",
    projectUrl: "https://fundamuvi.danielbanariba.com",
  },
  {
    title: "Arsenal de Odio — Sitio web de la banda",
    imageUrl: "project/arsenal-de-odio-2026.jpg",
    description:
      "Rediseño del sitio web oficial de una banda de thrash metal de Tegucigalpa: dirección de arte propia, hero fijado con video y fotos en vivo, reproductor de Spotify, mercadería y galería. Sitio estático con imágenes AVIF/WebP, probado con Playwright en 10 tamaños de pantalla, solo con teclado, sin JavaScript y con movimiento reducido.",
    technologies: ["Astro", "Tailwind CSS", "GSAP", "TypeScript", "Playwright"],
    documentacionUrl: "/arsenal-de-odio",
    projectUrl: "https://arsenaldeodio.danielbanariba.com",
  },
  {
    title: "Navidrome — Open Source",
    imageUrl: "project/navidrome/banner.jpg",
    description:
      "Contribuciones mergeadas al servidor de streaming musical Navidrome. Frontend en React, fixes de accesibilidad y nuevas features.",
    technologies: [
      "React",
      "react-admin",
      "JavaScript",
      "Accesibilidad",
      "Open Source",
    ],
    documentacionUrl: "/navidrome",
    githubUrl:
      "https://github.com/navidrome/navidrome/pulls?q=is%3Apr+author%3Adanielbanariba+is%3Amerged",
    projectUrl: "https://github.com/navidrome/navidrome",
  },
  {
    title: "Navidrome + Lidarr — Biblioteca musical autocompletable",
    imageUrl: "project/navidrome-lidarr-bridge/banner.jpg",
    description:
      "Sistema que completa y mejora una biblioteca musical self-hosted de 2000 álbumes sin intervención. Resuelve nombres ambiguos comparando catálogos en vez de adivinar (10 bandas se llaman \"Delirium\"), audiciona varios torrents del mismo álbum y detecta transcodificaciones midiendo el acantilado del espectro con FFT, y marca los discos guardados con pérdida ofreciendo buscar una copia mejor. Servicio Python sin dependencias, userscript y 5 herramientas CLI.",
    technologies: [
      "Python",
      "JavaScript",
      "Docker",
      "nginx",
      "numpy",
      "FFmpeg",
      "MusicBrainz",
      "Lidarr",
      "Prowlarr",
    ],
    documentacionUrl: "/navidrome-lidarr-bridge",
    githubUrl: "https://github.com/danielbanariba/navidrome-lidarr-bridge",
    projectUrl:
      "https://github.com/danielbanariba/navidrome-missing-albums-userscript",
  },
  {
    title: "hvault — Sincronización de Certificados TLS",
    description:
      "Servicio en Rust puro (CLI + daemon) que sincroniza certificados TLS de Traefik entre nodos vía HashiCorp Vault (KV-v2): escritura atómica para hot-reload sin downtime, validación x509 sin OpenSSL y UI de administración en Leptos/WASM con OIDC.",
    technologies: ["Rust", "HashiCorp Vault", "Traefik", "Leptos", "WASM", "OIDC", "x509"],
  },
  {
    title: "MCP Servers Suite — Fleet propio en producción",
    description:
      "Fleet de 6 servidores MCP (Model Context Protocol) propios que permiten operar orquestación, bases de datos, archivos y despliegues desde un asistente de IA, con 304 consultas SQL parametrizadas. Endurecido con validador SQL read-only, confirmación de dos pasos para mutaciones, optimización de tokens (~10-20x) y auditoría adversarial multiagente.",
    technologies: ["Python", "MCP", "Dagster", "SQL Server", "Claude Code", "smbprotocol", "Dokploy"],
  },
  {
    title: "Metal Archive",
    imageUrl: "project/metal-archive.png",
    description:
      "Catálogo de álbumes de metal sincronizado automáticamente desde YouTube. Migrado de Reflex a Astro: el sitio se genera estático desde SQLite y carga como HTML completo, con reproductor de YouTube y búsqueda. Páginas de banda y un microservicio FastAPI para los formularios.",
    technologies: [
      "Astro",
      "Preact",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLite",
      "YouTube API",
    ],
    documentacionUrl: "/metal-archive",
    githubUrl: "https://github.com/danielbanariba/links-bio",
    projectUrl: "https://danielbanariba.com/metal-archive",
  },
  {
    title: "Canal de YouTube Automatizado",
    imageUrl: "project/click-auto-editor.png",
    description:
      "Pipeline que automatiza un canal de YouTube: scraping de música underground, renderizado 4K con efectos VHS, aprobación de cada video por Telegram, subida programada con gestión de playlists y copyright, y Shorts diarios que también salen como Reels de Facebook y en TikTok.",
    technologies: [
      "Python",
      "C++",
      "CUDA",
      "FFmpeg",
      "Playwright",
      "YouTube API",
      "Telegram Bot API",
    ],
    documentacionUrl: "/canal-youtube-automatizado",
    githubUrl: "https://github.com/danielbanariba/click-auto-editor",
    projectUrl: "https://www.youtube.com/@danielbanariba",
  },
  {
    title: "Sistema Contable",
    imageUrl: "project/azure-app-service.png",
    description:
      "Infraestructura en Azure para un sistema contable. Incluye red virtual, base de datos SQL, almacenamiento y aplicación web.",
    technologies: ["Azure", "Terraform"],
    documentacionUrl: "/sistema-contable",
    githubUrl: "https://github.com/danielbanariba/sistema-contable",
  },
  {
    title: "Analyzepy",
    imageUrl: "project/analizador_lexico.png",
    description:
      "Es una herramienta que traduce código de Python a JavaScript, utilizando técnicas avanzadas de parsing y generación de código",
    technologies: ["Python", "Reflex"],
    githubUrl: "https://github.com/danielbanariba/analizador-lexico",
    projectUrl: "https://analyzepy-navy-orca.reflex.run/",
  },
  {
    title: "Resuelve Sistemas de Ecuaciones",
    imageUrl: "project/sistemas_de_ecuaciones.png",
    description:
      "Aplicación web para resolver sistemas de ecuaciones lineales, aplicando métodos algebraicos y ofreciendo una interfaz amigable para los usuarios.",
    technologies: ["Python", "Reflex"],
    githubUrl: "https://github.com/danielbanariba/sistemas-de-ecuaciones",
    projectUrl: "https://resuelvesistema-cyan-wood.reflex.run/",
  },
];
