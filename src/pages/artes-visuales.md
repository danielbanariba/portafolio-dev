---
layout: "/src/layouts/MarkdownLayout.astro"
title: Portafolio de Artes Visuales — Quince salas que se abren con la carrera
description: El portafolio de la licenciatura en Artes Visuales de la UNAH, organizado en 15 salas, una por disciplina del plan de estudios. Cada sala está cerrada hasta que tenga obra terminada, y la portada es una galería blanca que se transforma en el mundo de cada disciplina.
---

**Portafolio de Artes Visuales** es el registro de los proyectos que voy a hacer en la licenciatura en Artes Visuales de la UNAH, organizado como se organiza un portafolio de proyectos de sistemas. Tiene 15 salas, una por cada disciplina del plan de estudios. Cada sala está cerrada con candado hasta que tenga obra terminada de sus clases. La sección de encargos está abierta desde ya, para clientes de cualquier rubro.

**Sitio:** [arte.danielbanariba.com](https://arte.danielbanariba.com), en español y en inglés.

![Portada del sitio en escritorio, en blanco: el nombre «Daniel Banariba», la frase «Artista visual. Programa sus propias herramientas y empieza la licenciatura en Artes Visuales de la UNAH.», el contador «0 de 15 salas abiertas» y la lista de las 15 salas, cada una marcada «Bloqueada»](/project/artes-visuales/inicio.jpg)

---

## El problema

Estoy empezando la carrera, así que todavía no tengo obra de la carrera para mostrar. Aun así, quería tres cosas desde el primer día:

- un lugar donde quede el registro de cada proyecto de cada clase, igual que en sistemas se muestran los proyectos a un reclutador;
- que un cliente de cualquier rubro, sea cine, comercio o una banda, pueda pedirme un trabajo ya, sin esperar a que me gradúe;
- que el sitio no se vea vacío mientras no hay obra.

Un portafolio con secciones vacías se lee como un sitio abandonado. La respuesta fue convertir el plan de estudios en el propio contenido del sitio.

---

## Qué hice

1. **Quince salas tomadas del plan de estudios.** Las clases del plan 117 de la licenciatura quedan repartidas en 15 salas: Fotografía, Dibujo, Pintura, Escultura, Cerámica, Ilustración y cómic, Arte y cuerpo, Grabado e impresión, Arte digital, Arte en la red, Instalaciones, Video arte, Arte 3D, Textos y Proyecto final. En total son 32 códigos de clase, cada uno asignado a su sala.
2. **Una regla para abrir cada sala.** Una sala está abierta si tiene al menos un proyecto publicado, y cerrada si no tiene ninguno. No existe un interruptor manual: la regla vive en una sola función y todas las páginas la consultan. Publicar el primer proyecto de una clase es lo que abre su sala, y la portada lleva la cuenta («0 de 15 salas abiertas»).
3. **Una sala cerrada dice algo útil.** Muestra qué va a guardar y qué clases la abren. Nunca muestra fechas, notas ni horarios.
4. **Una imagen de referencia por sala.** Mientras está cerrada, cada sala muestra una obra histórica de su disciplina con su crédito completo. Son 15 imágenes de dominio público o con licencia abierta (dominio público, CC0, CC BY y CC BY-SA): 14 de Wikimedia Commons y una del Museo Metropolitano de Arte. Nunca se presentan como obra mía, y todas están acreditadas en la página de créditos.
5. **Encargos abiertos desde ya.** Los encargos están organizados por lo que necesita el cliente, no por quién es: video y animación, imagen e ilustración, fotografía, 3D y motion, y web e interactivos. Los precios son a convenir, como en los portafolios de artistas que estudié.
6. **Una ficha fija para cada proyecto.** Cada proyecto va a tener título, año, lugar, técnica, medidas, duración, crédito de la foto y «cómo se hizo». Esa última parte siempre dice la verdad: nombra las herramientas, el proceso y cualquier material hecho con IA. Las obras con duración la muestran, y las cuadrículas solo llevan título y año.

![La portada transformada en cada una de las 15 salas, en una cuadrícula de tres columnas: Fotografía en rojo de cuarto oscuro, Dibujo en papel gris, Pintura sobre lienzo amarillo, Escultura en yeso, Cerámica en terracota, Ilustración y cómic con puntos de trama, Arte y cuerpo en negro, Grabado e impresión con dos tintas, Arte digital en azul de pantalla, Arte en la red en gris de los años 90, Instalaciones en caja negra, Video arte en VHS, Arte 3D en un visor, Textos como un libro abierto y Proyecto final en un muro verde de museo](/project/artes-visuales/transformacion.jpg)

### La galería que se transforma

La portada es una galería blanca. Al pasar el mouse por una sala, o al llegar a ella con el teclado, toda la página se convierte en el mundo de esa disciplina:

- **Fotografía** es un cuarto oscuro con luz roja de seguridad.
- **Grabado e impresión** es una risografía de dos tintas, con un leve desfase de registro.
- **Arte digital** es una pantalla azul de píxeles.
- **Arte en la red** es la web de los años 90, con la imagen como un GIF tramado.
- **Video arte** es un cuadro de VHS pausado en un televisor de tubo.
- **Textos** es un libro abierto, con la imagen como una lámina numerada.
- **Proyecto final** es la noche de la inauguración: un muro de museo, un marco dorado y una cédula.

Las otras ocho salas siguen la misma idea. La imagen de referencia de cada sala también se procesa en el lenguaje de su disciplina: tramada en Ilustración y cómic, en relieve en Escultura, proyectada sobre una pared en Instalaciones.

En el teléfono no hay mouse, así que manda la sala que queda en el centro de la pantalla mientras bajas. Si el visitante pidió menos movimiento, el cambio es inmediato y sin animación. Sin JavaScript, el índice sigue funcionando como lista de enlaces y cada sala muestra su estilo en su propia página.

![Seis salas por dentro en escritorio: Fotografía, Grabado e impresión, Arte en la red, Video arte, Textos y Proyecto final, cada una con su nombre, el aviso «Bloqueada», qué va a guardar, las clases que la abren y su imagen de referencia tratada en su propio estilo](/project/artes-visuales/salas.jpg)

### En el teléfono

<img class="mockup" src="/project/artes-visuales/movil.webp" alt="El sitio en dos teléfonos: a la izquierda la portada transformada en Ilustración y cómic, con la lista de salas en letra de cómic sobre papel con puntos de trama; a la derecha la sala de Video arte, con barras de color, «PLAY», un contador de tiempo y el título en letra de pantalla">

---

## Diseño

La primera versión fue una «sala oscura»: fondo oscuro y tonos bronce. La descarté porque se parecía a los sitios que ya hice para [Arsenal de Odio](/arsenal-de-odio) y [Brutal Ink](/brutal-ink). Un portafolio de arte tenía que verse como obra, no como otro sitio de producto.

De ahí salió la idea de que cada disciplina tenga su propio estilo. Antes de diseñar revisé 80 sitios de artistas, organizados por disciplina, y 8 sitios de artistas que venden su trabajo. De esa revisión tomé varias reglas:

- la unidad es el proyecto o la serie, no una imagen suelta;
- todos los proyectos usan la misma ficha;
- se muestra el proceso, porque las herramientas y los bocetos dan credibilidad;
- los encargos empiezan con una conversación sobre objetivos, plazos y presupuesto, y las tarifas no se publican.

Cada sala tiene su propia tipografía. Son 16 en total, todas con licencia SIL Open Font License, servidas desde el propio sitio y acreditadas en la página de créditos.

---

## Cómo funciona por dentro

- **Un atributo cambia el mundo.** La página entera cambia según el atributo `data-room` de la etiqueta `<html>`. Cada sala tiene una hoja de estilos propia, y todas sus reglas empiezan por su atributo, así que ninguna sala puede pintar a otra.
- **Filtros SVG para las imágenes.** Cada sala trae sus propios filtros: luz de seguridad roja, dos tintas que se superponen, posterizado con canales separados, el corrimiento de color del VHS y el tramado de un GIF de pocos colores.
- **Un registro con pruebas.** Un solo archivo registra cada sala con su tratamiento y su tipografía. Una prueba falla si la hoja de estilos, el registro y las fuentes no coinciden, o si alguna hoja intenta cargar algo de otro dominio.
- **Lo que llega al final de cada período.** Los trabajos se dejan en una carpeta por período, clase y proyecto, con una nota que trae los datos de la ficha. Las instrucciones para pasarlos al sitio están en el propio repositorio y cualquier herramienta de IA las puede seguir. Los archivos originales nunca entran a Git.

---

## Privacidad

- El sitio nunca publica notas, horarios, números de cuenta ni nombres de docentes o compañeros.
- Una sala cerrada no dice cuándo se va a abrir.
- El servidor solo entrega archivos estáticos. La política de seguridad de contenido (CSP) no deja cargar scripts, fuentes ni imágenes de otros dominios.

---

## Cómo lo probé

- **Pruebas con Vitest (36):**
  - la regla de las salas;
  - los datos de las 15 salas y sus clases;
  - los identificadores de proyecto;
  - las rutas en los dos idiomas;
  - los créditos y las imágenes de referencia;
  - el registro de estilos y tipografías.
- **Revisión de tipos con `astro check`:** 0 errores. El sitio se construye completo, con 39 páginas.
- **Revisión en el navegador:**
  - capturas de cada sala a 1440 px y a 390 px de ancho;
  - un inspector en Chromium que mide el contraste y el tamaño de la letra en cada sala.
- **Después de publicar:** pruebo las páginas y las fuentes en el sitio publicado, a través de Cloudflare.

Algunos problemas que encontré y corregí:

- el nombre de la portada se cortaba en pantallas de unos 900 px de ancho;
- en la sala de Grabado, aplicar el filtro de tinta a recuadros grandes con degradado dejaba barras opacas; la solución fue superponer círculos translúcidos;
- las tipografías se sirven solo con los caracteres latinos y no traen la flecha (→), así que las flechas pasaron a ser SVG.

---

## Stack

- **Sitio:** Astro con salida estática, TypeScript estricto y rutas en español e inglés. Los estilos de las salas son CSS con filtros SVG.
- **Pruebas:** Vitest y `astro check`.
- **Publicación:** Caddy detrás de un túnel de Cloudflare, como servicio de systemd en mi propia máquina. El script de publicación corre las pruebas, construye el sitio y reemplaza la copia publicada completa.

[Ver el sitio](https://arte.danielbanariba.com)
