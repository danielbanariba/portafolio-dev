---
layout: "/src/layouts/MarkdownLayout.astro"
title: Metal Archive - Catálogo de Metal Underground
---

Archivo de más de 800 álbumes y EP de metal underground, de unas 780 bandas y 60 países, sincronizado dos veces por día desde mi canal de YouTube. Es un sitio estático con interfaz de app de música: cualquier portada se reproduce en el momento, con cola, shuffle y repeat, y la música sigue sonando mientras se navega por el sitio. El sync, el build, el deploy y las alertas corren solos en un servidor Linux.

Lo empecé con Reflex (Python full-stack) y lo **migré a Astro** por rendimiento. Reflex renderiza todo por WebSocket: cada página bajaba ~1 MB de JS y 687 KB de CSS, y abría un WebSocket para hidratar el estado antes de pintar un solo álbum. El catálogo es contenido estático, igual para todos y cambia dos veces por día, así que la herramienta correcta era un sitio estático, no una app con estado en tiempo real.

| Métrica                  | Reflex (antes)                          | Astro (hoy)                                   |
| ------------------------ | --------------------------------------- | --------------------------------------------- |
| Lo que baja cada página  | 1 MB de JS + 687 KB de CSS + WebSocket  | ~14 KB de HTML y ~34 KB de JS (gzip)          |
| Contenido                | shell vacío que se hidrataba por socket | renderizado en el HTML                        |
| Páginas                  | todo en runtime                         | HTML estático (~1.150 URLs en el sitemap)     |

---

## Arquitectura

![Arquitectura de Metal Archive](/project/metal-archive/arquitectura.svg)

La base de datos vive solo en el servidor, así que el build corre ahí mismo y publica en Vercel el resultado ya construido (`vercel deploy --prebuilt`), sin subir la base a ningún lado. Los formularios (enviar una banda, contacto) van a una API FastAPI propia que entra por Cloudflare Tunnel, guarda en SQLite y avisa por correo.

---

## Un reproductor que no se corta

El reproductor es un island de Preact sobre el IFrame Player de YouTube y vive en todo el sitio, no en una página:

- **Cola desde cualquier lado**: cualquier tarjeta o resultado de búsqueda arranca o se suma a la cola. Los videos que YouTube no deja embeber se saltan solos.
- **Un solo iframe que nunca se mueve**: la vista "now playing", la hoja en el móvil y el video flotante usan el mismo iframe. Moverlo en el DOM corta la música, así que el iframe queda quieto y lo que cambia es dónde se dibuja.
- **Cada álbum es un solo video**: la barra de progreso está partida por pistas, y el tema que suena se marca al cruzar el inicio del siguiente.
- **Autoplay sin perder el gesto del usuario**: el click llama a `seekTo` y `playVideo` en el mismo handler, sin pasar por un backend, porque el navegador solo deja reproducir si el sonido sale de un gesto del usuario.
- **El color de la portada que suena tiñe el archivo**, con un contraste mínimo garantizado para que el texto se lea sobre cualquier portada.

---

## Portadas recortadas del video

Las portadas salen de la miniatura de cada video de YouTube, que es 16:9 y trae la portada adentro junto con otros elementos. Un detector propio encuentra y recorta el cuadrado de la portada. Para afinarlo revisé a mano 2.750 recortes, saqué de ahí 12 diseños de miniatura distintos, y los casos que el detector no resuelve llevan una corrección guardada en el repositorio.

---

## Operación sin manos

- **Sync** a las 06:00 y a las 18:00 con un timer de systemd: lee el canal con la YouTube Data API, separa los álbumes y EP de los sencillos, Shorts y lyric videos, normaliza géneros y países, y es incremental, con una pasada completa cada dos días. Si un sync va a borrar más del 5 % del catálogo, se frena en vez de borrar.
- **Deploy al mergear**: un merge a `main` llega a producción en unos 5 minutos. Reinstala dependencias solo si cambiaron, comparte un lock con el sync para no pisarse, se frena si hay una migración pendiente y manda una sola alerta por falla.
- **Alertas**: cualquier servicio que falla me manda un correo.

Las alertas existen porque los errores silenciosos me costaron. Durante más de tres semanas el deploy falló sin avisar porque la sesión del CLI de Vercel había vencido. Otra vez, el CLI se actualizó solo en medio de un deploy: el sitio salió bien, pero el proceso viejo se cayó y el deploy figuró como fallido. Hoy cada falla avisa una vez, y el CLI corre en modo CI, donde no se actualiza solo.

---

## Seguridad y SEO

- **Formularios**: límite de envíos, honeypot contra bots, límites por campo y bloqueo de saltos de línea inyectados en los encabezados del correo.
- **Headers de seguridad** inyectados en el build y verificados en producción.
- **SEO**: el sitio está en inglés, con canonical, sitemap, robots, JSON-LD, Open Graph y una 404 propia.

---

## Funcionalidades

- Interfaz de app de música: barra lateral y panel en escritorio, riel en tablet y barra de pestañas en el móvil.
- Búsqueda y exploración unificadas sobre un índice JSON, con filtros en la URL y banners de color por género, país y año.
- Páginas de banda cuando la banda tiene dos trabajos o más.
- Botón "Surprise me" para un álbum al azar.
- Accesible: foco visible, zonas de toque de 44 px, funciona desde 320 px de ancho y respeta "reducir movimiento".

---

## Stack Tecnológico

| Categoría     | Tecnologías                                                        |
| ------------- | ------------------------------------------------------------------ |
| Frontend      | Astro 7 (SSG) + islands de Preact 11 + TypeScript 7, CSS propio    |
| Datos (build) | better-sqlite3 sobre SQLite (solo lectura), sharp                  |
| Reproductor   | YouTube IFrame Player API                                          |
| Sync          | Python, YouTube Data API v3, timers de systemd                     |
| Formularios   | FastAPI + SQLModel + Alembic, Gmail SMTP                           |
| Deploy        | Build en el servidor + Vercel (`--prebuilt`), Cloudflare Tunnel    |
| Calidad       | node:test, pytest, ruff                                            |
