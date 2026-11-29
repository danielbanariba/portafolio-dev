---
layout: "/src/layouts/MarkdownLayout.astro"
title: Mallas UNAH — Mapas interactivos de los planes de estudio
description: El plan de estudios de 89 carreras de la UNAH como mapa interactivo. Muestra requisitos, la cadena más larga, las clases que puedes matricular y lee el historial académico dentro del navegador. Los datos salen de los PDF oficiales con un lector propio en Python, y el sitio es estático.
---

**Mallas UNAH** muestra el plan de estudios de cada carrera de la Universidad Nacional Autónoma de Honduras como un mapa interactivo. Eliges tu carrera, marcas las clases que ya aprobaste y ves qué puedes matricular, qué desbloquea cada clase y cuál es la cadena de requisitos más larga que te queda. También puedes leer tu historial académico del Portal Estudiantil y marcarlo todo de una vez. Hice el lector de los PDF, la base de datos, el diseño, el sitio y la publicación.

**Sitio:** [mallas.danielbanariba.com](https://mallas.danielbanariba.com). No es un sitio oficial de la UNAH, y lo dice en cada página: el plan sirve como guía y se confirma con la coordinación de la carrera.

![Mapa de Ingeniería Industrial en escritorio con 9 clases aprobadas: el mouse sobre FS-200 Física II ilumina su requisito, FS-100, y las clases que abre, II-311 e IM-315, mientras el resto del plan se atenúa](/project/mallas-unah/mapa.jpg)

---

## El problema

La UNAH publica el plan de cada carrera como un folleto en PDF, con tablas por período: código, nombre, unidades valorativas (UV) y requisitos. Para saber qué clase desbloquea a cuál, o qué tan larga es la cadena que falta, hay que seguir los códigos a mano entre tablas y columnas. Además, cada folleto está diagramado distinto.

Quería que un estudiante de cualquier carrera pudiera:

- ver su plan como un mapa y no como una tabla;
- marcar lo que ya aprobó y saber qué puede matricular;
- cargar su historial sin escribir clase por clase;
- hacer todo eso sin crear una cuenta ni darle su contraseña a nadie.

---

## Qué hice

1. **Selector de carrera.** Búsqueda por nombre, filtro por grado (Licenciatura, Ingeniería, Técnico Universitario, Maestría) y los sellos de las diez facultades para filtrar con un clic. Cada carrera tiene su propia dirección, como `/arquitectura` o `/licenciatura-en-letras`.
2. **El plan como mapa.**
   - Los períodos son filas agrupadas por año.
   - Cada clase es una caja con el color de su departamento.
   - Las optativas sin código son hexágonos, y las flechas son los requisitos.
   - La leyenda dice cuántas clases hay de cada departamento.
3. **Marcar con un clic.** Al tocar una clase se marca como aprobada, y la lista «Puedes matricular» se actualiza. Las marcas viajan en el enlace, después del `#`: se pueden guardar o compartir sin cuenta.
4. **Cadenas de requisitos.** Al pasar el mouse sobre una clase, o al elegirla en «Puedes matricular», se ilumina lo que pide y lo que desbloquea, y el resto se atenúa. «Cadena más larga» muestra la ruta que más períodos va a tomar todavía: la que conviene no atrasar.
5. **Por períodos.** Acomoda lo que falta en los próximos períodos académicos, siguiendo los requisitos. El primer período trae todo lo que ya se puede llevar, y el estudiante decide cuánto matricular.
6. **Descargas.** El plan como PDF o como imagen, y un enlace con las marcas para compartir.

![Página de inicio en escritorio: el título «Elige tu carrera», el buscador, el filtro por grado (Todas, Ingeniería, Licenciatura, Técnico, Maestría), los diez sellos de «Filtra por facultad» y la lista de licenciaturas](/project/mallas-unah/selector.jpg)

![Ingeniería Industrial con «Cadena más larga» activada: las clases de la cadena numeradas desde «Paso 1 de 13» y el aviso «La más larga: 13 clases seguidas.»](/project/mallas-unah/cadena.jpg)

![Vista «Por períodos» de Licenciatura en Contaduría Pública y Finanzas con 10 de 55 clases aprobadas: arriba la fila «Ya aprobadas», debajo el I, II y III PAC de 2027 con las clases que se pueden llevar en cada uno, y a la derecha la lista «Puedes matricular» con 5 clases](/project/mallas-unah/periodos.jpg)

### El historial, sin copiarlo página por página

El historial académico vive detrás del inicio de sesión del estudiante en el Portal Estudiantil, y viene paginado. La primera versión pedía copiar y pegar cada página. La primera prueba con un historial real marcó cero clases, por dos razones:

- el portal escribe los códigos sin guion (`SC101`, cuando el plan dice `SC-101`);
- un historial largo ocupa varias páginas.

Ahora hay un **marcador**, «Leer historial UNAH», que se arrastra una vez a la barra de marcadores. Cuando lo tocas en la página del historial, hace esto:

1. vuelve a la página 1 y recorre todas las demás;
2. de cada fila guarda solo el código, y solo si la observación es APR;
3. al terminar, ofrece abrir Mallas con esos códigos después del `#`.

Para pasar de página, primero repite con `fetch` el envío del formulario de ASP.NET; si no puede, abre el enlace. Solo hace clic cuando el clic no recarga la página, para no perder lo leído. En el teléfono, donde no hay marcadores, queda la opción de copiar y pegar.

![Diálogo «Marcar con tu historial»: el marcador «Leer historial UNAH» para arrastrar a la barra de marcadores, el botón «Abrir el Portal Estudiantil» y la caja «Pega aquí el texto de tu historial» con el botón «Marcar aprobadas»](/project/mallas-unah/historial.jpg)

![Diagrama del historial: el marcador lee la tabla en el Portal Estudiantil, abre Mallas con los códigos después del #, el navegador los guarda en localStorage y el motor marca las clases; el servidor solo entrega archivos y ninguna flecha vuelve hacia él](/project/mallas-unah/historial.svg)

### Optativas y posibles equivalencias

Muchos planes no le ponen código a las optativas de formación general: dicen «Optativa III: Campo de las Artes y del Deporte». Un historial nunca coincidiría con ellas por código. El sitio trae el catálogo oficial de optativas por campo, del oficio DD-410 de la Dirección de Docencia (2014). Con ese catálogo, una clase aprobada que el plan no lista llena el primer espacio libre de su campo, por ejemplo «Artes y Deporte ← Natación (RR-174)». El catálogo no tiene lista de Humanidades, así que esa la tomé del plan que sí la imprime.

Entre carreras la UNAH no publica una tabla de equivalencias. Cada equivalencia es un dictamen del departamento, que el estudiante solicita. Por eso el sitio solo propone **posibles equivalencias**, encima del mapa, y el estudiante las marca si quiere:

- **Dentro del mismo departamento:** todas las palabras de un nombre están en el otro, y las compartidas son al menos la mitad del nombre más largo.
- **Entre departamentos:** tiene que ser la misma materia y del mismo nivel. Además, se nombra con al menos dos palabras de materia o lleva el mismo número de curso (HH-101 y HN-101, las dos «Historia de Honduras»). Una sola palabra es demasiado floja: cada carrera tiene su propio «Seminario de Investigación».

![Licenciatura en Biología después de leer un historial inventado de Ingeniería Industrial: el panel «Posibles equivalencias» propone MM-112 Matemáticas I ← MM-110 Matemática I y QQ-103 Química General ← QQ-206 Química I, cada una con su botón «Marcar», y un aviso dice que Inglés I (IN-101) y Natación (RR-174) llenaron las optativas de Lenguas Extranjeras y de Artes y Deporte](/project/mallas-unah/equivalencias.jpg)

### En el teléfono

<img class="mockup" src="/project/mallas-unah/movil.webp" alt="El sitio en dos teléfonos: a la izquierda Ingeniería en Sistemas Computacionales con 9 de 54 clases aprobadas y el primer período completo; a la derecha Licenciatura en Biología con el panel «Posibles equivalencias» y el aviso de las optativas llenadas desde el historial">

---

## De 110 folletos a 89 mapas

![Diagrama del proceso: la oferta académica de unah.edu.hn con 110 carreras, la descarga de 108 PDF, la lectura con PyMuPDF, las correcciones a mano, la base SQLite con su reporte de problemas, los JSON por carrera y el sitio estático publicado con Caddy y Cloudflare Tunnel](/project/mallas-unah/pipeline.svg)

Los datos se preparan en mi máquina, no en el sitio:

1. Un script lee la página de oferta académica de la UNAH (110 carreras) y descarga el PDF del plan de cada una.
2. El lector, en Python con PyMuPDF, trabaja con las palabras del PDF y sus coordenadas:
   - encuentra los encabezados de cada tabla y los títulos de período;
   - deduce dónde empieza cada columna a partir de las filas, porque las etiquetas del encabezado a veces están corridas;
   - arma las filas: una fila empieza en un código y su nombre puede ocupar varios renglones.
3. Todo entra a una base SQLite con carreras, clases, el plan de cada carrera y los requisitos. De ahí salen un JSON por carrera y un catálogo de cursos para el sitio.

**El lector nunca adivina.** Un código repetido en el mismo plan, un requisito que no existe o una fila que no encaja quedan como problema en un reporte. Además se ven en el mapa: un aviso en la clase afectada y el botón «Avisos del PDF». Corrijo a mano solo lo que el mismo PDF prueba. En Letras, por ejemplo, el PDF imprime «G-730», pero esa palabra mide justo el ancho de una «L» menos que las demás LG- de su columna, así que la renombré a LG-730.

![Licenciatura en Letras con el diálogo «2 avisos del PDF» abierto. El primer aviso dice que los períodos 7 a 10 aparecen en varios bloques del PDF, probablemente orientaciones. El segundo, que una fila incompleta, «RR-150-171 Educación Artística ó», no se tomó en cuenta. Abajo está el enlace «Ver el PDF oficial del plan».](/project/mallas-unah/avisos.jpg)

Resultado: 89 carreras con su plan, 4,171 clases y 4,448 requisitos. De las otras 21, dos no tienen plan publicado y 19 traen un PDF sin una tabla de clases que el lector pueda leer (dos son escaneos sin texto). Para esas carreras el sitio dice que no pudo leer el plan y remite a unah.edu.hn.

Solo 9 planes salen sin ningún aviso. El aviso más común (361 casos en 71 planes) es un requisito que no corresponde a ninguna clase del plan, como un código que el plan no lista. Queda escrito en la clase, en vez de dibujar una flecha inventada.

Cambiar el lector es delicado porque lo comparten todas las carreras. Por eso, antes de publicar un cambio, comparo fila por fila la lectura nueva contra la anterior en los 108 PDF. En Letras, el PDF imprime la columna de requisitos 2.5 puntos más arriba que el código, y cada clase tomaba el nombre de la fila de abajo. Con el arreglo cambiaron 151 filas en 27 planes. Revisé cada una: 120 recuperaron una primera palabra que se perdía, cinco sacaron un requisito que estaba pegado al nombre, y las demás las comparé con el PDF.

---

## Diseño

La primera versión era limpia y neutra, y no parecía de la UNAH. La rehice en dos ideas:

- **La forma de un plan de estudios impreso,** tomando como referencia los de UNITEC: períodos como filas, un riel por año a la izquierda, cajas de colores por departamento y conectores en ángulo recto.
- **La identidad de la propia UNAH:** el azul `#253a69` y el oro `#ffcc00` de unah.edu.hn, el color de cada facultad tomado de sus folletos y los diez sellos que la universidad publica.

Las tipografías son IBM Plex Sans y Plex Mono, servidas desde el propio sitio.

Después vino una ronda de simplificación: menos texto, una sola indicación en lugar de pasos numerados, y las acciones a la vista sin abrir menús. La primera persona que probó el selector lo leyó como una lista de facultades, así que debajo de «Elige tu carrera» agregué una frase que dice qué obtienes al elegirla.

---

## Privacidad

- El sitio nunca pide usuario ni contraseña de la UNAH.
- Las marcas van en el enlace, después del `#`. Los navegadores nunca envían esa parte al servidor.
- Del historial se guardan solo los códigos aprobados, en el `localStorage` del navegador. Nunca se guardan notas, secciones ni nombres, y «Borrar mis aprobadas» los olvida.
- El servidor solo entrega archivos estáticos. La política de seguridad de contenido (CSP) no deja cargar scripts ni hacer conexiones fuera del propio dominio.

---

## Cómo lo probé

- **Pruebas en Python (52), con pytest,** sobre el lector y la base. Los casos difíciles se prueban con PDF sintéticos generados dentro de la misma prueba, y también hay un PDF real como referencia.
- **Pruebas en JavaScript (41), con `node:test`,** sobre el motor de requisitos, el acomodo del mapa, las direcciones, la lectura del historial, las optativas y las equivalencias.
- **Comparación completa de los 108 PDF** antes de publicar cualquier cambio del lector.
- **Verificación en el navegador** con Playwright, en el sitio local y en el publicado. Cada falla que me reportaron la reproduje antes de arreglarla, y la volví a reproducir después para ver que ya no ocurría.

Algunos problemas que encontré y corregí:

- aparecían cajas «CA TOTAL 18 UV» marcadas como disponibles: eran filas de totales de créditos leídas como clases;
- el historial pegado marcaba cero clases, por los códigos sin guion del portal;
- después de publicar, algunos navegadores mezclaban la hoja de estilos vieja con el código nuevo. Cloudflare hace que el navegador guarde los `.css` cuatro horas, así que ahora cada publicación sirve la hoja de estilos con una dirección nueva;
- al volver a una carrera en la misma pestaña desaparecían las posibles equivalencias: se calculaban solo la primera vez.


---

## Stack

- **Datos:** Python con uv, PyMuPDF para leer los PDF y SQLite.
- **Sitio:** HTML, CSS y JavaScript con módulos ES, sin framework ni paso de compilación. El mapa es SVG.
- **Publicación:** Caddy detrás de un túnel de Cloudflare, como servicio de systemd en mi propia máquina. Un script publica solo lo que está en un commit.
- **Pruebas:** pytest, `node:test` y Playwright.

[Ver el sitio](https://mallas.danielbanariba.com)
