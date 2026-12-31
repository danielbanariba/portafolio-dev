---
layout: "/src/layouts/MarkdownLayout.astro"
title: Canal de YouTube Automatizado
---

Este proyecto es un sistema end-to-end que opera un canal de YouTube de música extrema underground. Busca álbumes en cuatro fuentes y me pregunta por Telegram cuáles publicar. Desde ahí corre solo: renderiza el video en 4K con estética VHS, lo sube y lo programa, y gestiona las playlists y los reclamos de copyright. Además, los álbumes que ganan vistas reciben Shorts que salen a la vez en YouTube, Facebook y TikTok.

Los álbumes salen de cuatro fuentes:

- **scrapper-deathgrind**: un repositorio propio que descubre, filtra y descarga música underground desde DeathGrind.club, y deja cada álbum en una carpeta de cola.
- **metal-tracker**: lanzamientos de este año y del anterior en 320 kbps o FLAC. Las descargas de cada banda en ese sitio también deciden qué álbumes de la cola se ofrecen primero.
- **Cinco blogs centroamericanos**, leídos desde sus feeds de Blogger.
- **El archivo de un canal anterior**, cuyos videos vuelven en 4K.

**click-auto-editor** hace el resto: elige el próximo álbum, pregunta, renderiza, sube y opera el canal.

## Arquitectura General del Pipeline

![Diagrama de arquitectura del pipeline](/project/canal-youtube-automatizado/arquitectura.svg)

---

## Parte 1: Scrapper DeathGrind

### Que hace

Scrappea la API de **DeathGrind.club** (una base de datos comunitaria de metal extremo) para descubrir música underground, filtrarla, descargar los archivos de audio y organizarlos en carpetas listas para el editor de video. La extracción la lanzo a mano, y lo que baja queda en la cola de la que el canal elige el próximo álbum.

### Pipeline de Scraping

![Pipeline de scraping](/project/canal-youtube-automatizado/pipeline-scraping.svg)

### Sistema de Filtrado Inteligente

El scraper aplica **8 filtros en cascada** para no descargar música ya difundida ni gastar créditos de más:

1. **Filtro de sellos discográficos**: una lista negra (`lista_sello.txt`) excluye los releases de sellos grandes.

2. **Filtro de tipo de disco**: elijo qué tipos procesar (Album, EP, Demo, Split, etc.).

3. **Filtro de duplicados**: lo que figura en `descargados.txt` no se vuelve a descargar.

4. **Filtro de fallidos**: un release cuyos links fallaron queda en `fallidos_bandas.txt` y se salta durante 30 días, para no gastar otro crédito enseguida.

5. **Filtro de YouTube (el más innovador)**: Playwright con stealth busca cada release en YouTube. Si encuentra el álbum o EP completo, lo descarta por conocido. Si la búsqueda falla, el release pasa marcado como «sin verificar».

6. **Filtro de ya publicados**: antes de pedir los links, compara contra el registro de álbumes del canal (`ya_publicados.tsv`, de click-auto-editor).

7. **Filtro de cola**: salta los álbumes que ya esperan en una carpeta de render.

8. **Lista negra de bandas**: salta las bandas vetadas en click-auto-editor, también al descargar.

### Creditos de descarga

DeathGrind cobra **1 crédito por cada álbum** del que se piden los links de descarga, y da 1 crédito por cada like. Una vez al día, un temporizador de systemd da like a los posts de los álbumes descargados que ya están en el canal: espera entre 45 y 120 segundos entre uno y otro, da como mucho 150 por día y nunca quita uno. Si el sitio responde algo inesperado, se detiene. También se pueden dar a mano con un script que abre los posts en el navegador, uno por uno.

Los links se piden empezando por los posts más nuevos, que siguen vivos más a menudo. Si los créditos se acaban, ese paso se detiene en vez de seguir pidiendo.

### Tecnologias del Scraper

| Componente              | Tecnologia                                    |
| ----------------------- | --------------------------------------------- |
| Lenguaje                | Python                                        |
| Scraping/Automatizacion | Playwright + playwright-stealth               |
| HTTP                    | Requests                                      |
| Descargas Mega          | megadl (megatools)                            |
| Extraccion              | unrar, 7z, zipfile, tarfile                   |
| Tareas programadas      | systemd timer (likes diarios)                 |
| Deteccion de recursos   | psutil (auto-ajuste de workers segun CPU/RAM) |

---

## Parte 2: Click Auto Editor

### Que hace

Toma los álbumes de las cuatro fuentes (audio + portada) y pregunta por Telegram cuáles publicar. Con los aprobados produce videos 4K con estética VHS retro, los sube a YouTube con metadata auto-generada, gestiona las playlists y prepara las disputas de copyright, que se envían al apretar un botón en Telegram.

### Pipeline de Renderizado

![Pipeline de renderizado](/project/canal-youtube-automatizado/pipeline-renderizado.svg)

### Cadena de Efectos VHS (CUDA)

El look VHS es un port a CUDA del efecto Arsenal VHS (de FilmCraft, con licencia MIT o Apache-2.0), que intercala en cada cuadro pasos de color y de daño de cinta. Se aplica solo al fondo: la portada, el logo y la lista de temas van encima, nítidos. Los ajustes y la semilla son fijos, así que el mismo cuadro sale siempre idéntico. Después de la intro, una transición VHS de 2 segundos da paso al álbum.

![Cadena de efectos VHS (CUDA)](/project/canal-youtube-automatizado/cadena-vhs.svg)

**Detalles técnicos del renderizador C++/CUDA:**

- Decodificación de la intro con NVDEC (GPU)
- Codificación con NVENC: H.264, preset p1, CQ 26 con tope de 45 Mbps (unos 22 Mbps medidos)
- Luma y croma filtradas por separado, con desenfoques gaussianos hechos en tres pasadas de caja (costo fijo por píxel)
- Double buffering (ping-pong) en memoria GPU y codificación en un hilo aparte
- CUDA streams para ejecución asíncrona
- NVIDIA Performance Primitives (NPP) para el desenfoque del fondo y el escalado de la intro

### Pipeline de Subida a YouTube

![Pipeline de subida a YouTube](/project/canal-youtube-automatizado/pipeline-subida.svg)

### Publicación con aprobación por Telegram

Un servicio de systemd publica un álbum por vez, y no sube nada sin mi visto bueno:

1. Elige el próximo álbum alternando cuatro turnos: el más popular de la cola, el más nuevo de la biblioteca, una novedad de metal-tracker y una de los blogs centroamericanos.
2. Antes de renderizar, me manda por Telegram la captura de su búsqueda en YouTube y la portada, con tres botones: **Renderizar y subir**, **Censurar** y **Eliminar (ya está publicado)**. Si el álbum todavía no está descargado, primero pregunta **Descargar** o **Saltar**. Con **Censurar**, un modelo local tapa con cajas negras lo que no puede mostrarse, y yo apruebo el resultado.
3. Un modelo local revisa que la portada no muestre autolesión ni una foto explícita; si la muestra, me pregunta antes de seguir. Después renderiza el video y verifica que tenga audio, que dure lo que suman la intro y el álbum, y que sea 4K. Si algo falla, no sube nada y me vuelve a preguntar.
4. Lo sube como privado, le pone la miniatura y borra la carpeta. Una hora después de que YouTube lo procesa, revisa en YouTube Studio si tiene reclamos de copyright:
   - Si tiene un reclamo, lo programa para dos años después y me pregunta si lo impugno. Si el reclamo se libera, lo reprograma solo.
   - Si no tiene, lo publica en el momento. Si otro video salió o está programado a menos de media hora, lo programa en el primer hueco libre.
   - Si la página no deja claro si hay un reclamo, me pregunta en vez de adivinar.
5. Después intenta configurar las miniaturas dinámicas en Studio. Cuando el video ya es público, un temporizador lo suma a las listas de su banda, género, país y año.

Mientras un álbum sube, el siguiente aprobado ya se renderiza, y en el modo lista apruebo varios de una vez. Si el servicio se reinicia, las preguntas pendientes siguen ahí.

### Shorts en YouTube, Facebook y TikTok

![Shorts en YouTube, Facebook y TikTok](/project/canal-youtube-automatizado/shorts.svg)

Un segundo servicio convierte los álbumes que están ganando vistas en Shorts. No pregunta antes de publicar:

1. Cada 3 horas anota las vistas de todos los videos del canal. Hasta 10 veces por día, con una hora entre uno y otro, elige el álbum que más vistas por hora ganó en las últimas 48 horas.
2. Arma un video vertical de 45 segundos con el pasaje de más energía de uno de sus temas: el logo de la banda, la portada, el título del tema y barras de espectro. El final se funde con el comienzo para que el Short quede en bucle, y en los últimos segundos aparece "FULL ALBUM" con una flecha.
3. Lo sube a YouTube y enseguida lo publica como Reel en la página del canal en Facebook y como video en TikTok. Esas dos van con Playwright, en un navegador con la sesión abierta: la API de TikTok solo publica videos privados desde una app sin auditar. Antes de publicar en Facebook, verifica que el navegador actúe como la página y no como mi perfil personal.
4. Me avisa por Telegram con los enlaces y un botón **🗑 Borrar** que lo quita de las tres plataformas. Nada se borra sin que yo lo apriete.

Lo más delicado es no publicar dos veces. Facebook no devuelve el id del Reel, así que el sistema lo busca por su descripción en la pestaña de Reels de la página. Si el servicio se corta a mitad de una publicación, al volver busca primero y publica solo si el Reel no está. Un Short que salió sin Reel, por ejemplo con la sesión de Facebook cerrada, lo recibe después: uno cada media hora, del más nuevo al más viejo.

Facebook limita los enlaces que una página puede poner por mes en reels, publicaciones y comentarios (8, sin la suscripción Meta One). Pasado el límite, un cartel de Meta One tapa el botón **Publicar** y el Reel no sale. El sistema reconoce el cartel, publica ese mismo Reel en el momento sin el enlace y sigue sin enlaces hasta el día 1 del mes siguiente. No cuenta los enlaces: si Facebook cambia el número, se adapta solo.

### Archivo de un canal anterior

![Archivo de un canal anterior](/project/canal-youtube-automatizado/archivo.svg)

El canal vuelve a publicar, en 4K y con la misma estética, los videos del archivo de un canal anterior, y libera el disco a medida que salen:

1. Para cada video, busca la portada del álbum en Deezer e iTunes, y busca el álbum en YouTube para ver si otro canal ya lo subió.
2. Me pregunta por Telegram, hasta cinco a la vez, si la portada encontrada es la del video viejo, con la captura de la búsqueda en YouTube antes de cada pregunta. Los botones son **Es la misma**, **No es**, **Es la misma, censurar** y **Ya está en YouTube**.
3. Con **Es la misma**, saca el audio del video viejo, arma el tracklist desde sus capítulos o su descripción, y el álbum entra a la cola de render antes que el resto. Con **censurar**, pasa antes por la censura de la portada.
4. Cuando el video nuevo ya está subido y programado, la carpeta vieja pasa 24 horas a la papelera, con un botón para deshacerlo. **Ya está en YouTube** la manda a la papelera sin subirla.

Las respuestas se preparan de a una, desde una fila guardada en disco: dos respuestas seguidas no se pisan, un reinicio no pierde ninguna y, si el disco del archivo se desconecta, la fila espera a que vuelva. Un álbum marcado para censurar nunca se renderiza sin pasar por la censura, aunque el servicio se reinicie a mitad de su preparación.

### Automatizacion de Copyright

Los reclamos de copyright se impugnan, nunca se apelan. El servicio me manda por Telegram quién reclama, y Playwright envía la impugnación en YouTube Studio solo si aprieto **Impugnar**, porque es una declaración a mi nombre. Si el reclamante está en mi lista negra, solo puedo conservar o eliminar el video. Si YouTube pide verificar mi identidad, paso la verificación a mano en una ventana visible.

Una vez al día revisa lo impugnado: si el reclamo se libera y el video no había salido, lo reprograma; si la impugnación termina y el reclamo sigue, me pregunta si lo conservo o lo elimino. Con `/mapear_canal` busco los reclamos de todo el canal y puedo impugnar los pendientes con un solo botón.

![Automatización de copyright](/project/canal-youtube-automatizado/automatizacion-copyright.svg)

---

## Stack Tecnologico Completo

### Scrapper DeathGrind

| Categoria              | Tecnologias                              |
| ---------------------- | ---------------------------------------- |
| Lenguaje               | Python                                   |
| Scraping               | Playwright, playwright-stealth, Requests |
| Descargas              | megadl (megatools)                       |
| Extraccion de archivos | unrar, 7z, zipfile, tarfile              |
| Automatizacion         | systemd timer                            |
| Sistema                | psutil (auto-deteccion de recursos)      |

### Click Auto Editor

| Categoria       | Tecnologias                                                                      |
| --------------- | -------------------------------------------------------------------------------- |
| Lenguaje        | Python (orquestacion) + C++/CUDA (renderizado GPU)                               |
| Renderizado GPU | CUDA Toolkit (SM 8.6), NVDEC, NVENC, NPP                                         |
| Video           | FFmpeg (libavcodec, libavformat, libavutil, libswscale)                          |
| Audio           | FFmpeg (mezcla AAC), mutagen, pydub                                              |
| Imagenes        | Pillow (cuadro del video, miniaturas, sombras)                                   |
| YouTube API     | google-api-python-client, google-auth-oauthlib                                   |
| Automatizacion  | Playwright (YouTube Studio, disputas, Facebook y TikTok)                         |
| IA              | Modelo de visión local en Ollama (revisión y censura de portadas), ONNX Runtime  |
| Publicación     | Telegram Bot API (botones de aprobación), systemd                                |
| Sistema         | psutil, ramdisk tmpfs (20 GB)                                                    |

### Requisitos de Hardware

- **GPU**: NVIDIA con soporte NVENC/NVDEC (compilado para RTX 3090 Ti, SM 8.6)
- **RAM**: 64 GB (20 GB para ramdisk tmpfs)
- **CPU**: Intel i9-9900K o equivalente
- **Almacenamiento**: disco externo para la biblioteca de música, un SSD SATA para los temporales que no entran en RAM y otro SSD donde los videos renderizados esperan la subida
- **SO**: Linux (Arch/CachyOS)
