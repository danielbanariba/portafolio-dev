---
layout: "/src/layouts/MarkdownLayout.astro"
title: Política de privacidad de Diario de artes
description: "Qué datos usa la herramienta de Diario de artes al subir videos a TikTok, dónde se guardan y cómo borrarlos."
---

*Vigente desde el 3 de diciembre de 2026.*

Esta política explica qué datos usa la herramienta **Diario de artes** (en adelante, "la herramienta"), creada por
Daniel Banariba para subir los episodios de su serie a sus propias cuentas de TikTok, y qué hace con ellos.

## Qué datos recibe de TikTok

Cuando el titular de la cuenta autoriza la herramienta con TikTok (Login Kit), TikTok le entrega:

- un **token de acceso** y un **token de renovación**, que permiten enviar videos a la bandeja de esa cuenta;
- el **identificador de la cuenta** (`open_id`) y la lista de **permisos concedidos**.

La herramienta pide dos permisos: `user.info.basic`, que TikTok exige para iniciar sesión, y `video.upload`, para
enviar videos a la bandeja como borradores. No consulta ni guarda el nombre, la foto, los seguidores, los videos
publicados ni ningún otro dato del perfil.

## Para qué los usa

Solo para enviar a la bandeja de TikTok los videos que el titular de la cuenta elige y para consultar en qué estado
quedó cada envío. La herramienta nunca publica: cada video lo revisa y lo publica el titular desde la app de TikTok.

## Qué guarda y dónde

Todo se guarda únicamente en la computadora del titular, en una carpeta privada a la que solo accede su usuario:

- los tokens y el identificador de la cuenta;
- un registro de los envíos: la ruta del archivo en la computadora, una huella de su contenido (para no enviar dos veces el mismo video),
  el identificador de publicación que devuelve TikTok, el estado y la fecha.

La herramienta no tiene servidores, bases de datos externas ni copias en la nube.

## Con quién se comparten

Con nadie. Los datos solo viajan a TikTok, por conexión cifrada (HTTPS), cuando hace falta para enviar un video o
consultar su estado. No se venden, no se ceden a terceros y no se usan para publicidad ni para analítica.

## Cuánto tiempo se guardan

- El token de acceso vence a las 2 horas y el de renovación a los 180 días; después hay que autorizar de nuevo.
- El registro de envíos se guarda hasta que el titular lo borra.

## Cómo retirar la autorización y borrar los datos

- La autorización se puede retirar en cualquier momento desde la configuración de TikTok, en la lista de apps con
  acceso a la cuenta. A partir de ese momento los tokens dejan de servir.
- Los datos guardados se borran eliminando la carpeta privada de la herramienta en la computadora del titular.

## Este sitio web

Las páginas de danielbanariba.dev no usan cookies ni herramientas de analítica propias. El sitio está alojado en
Cloudflare, que procesa datos técnicos de las visitas (como la dirección IP) para servir y proteger el sitio, según
su propia política de privacidad.

## Menores de edad

La herramienta no está dirigida a menores de edad ni recoge datos de ellos.

## Cambios

Esta política puede actualizarse. La versión vigente es siempre la publicada en esta página, con su fecha.

## Contacto

Para cualquier consulta sobre esta política o sobre tus datos, escribe al correo que aparece al pie de esta página.

---

**English summary:** When the account holder authorizes Diario de artes through TikTok Login Kit, the tool receives an
access token, a refresh token, the account's `open_id` and the granted scopes (`user.info.basic`, `video.upload`). It
uses them only to send the videos the account holder chooses to the TikTok inbox as drafts and to check each upload's
status; it never publishes. It does not read or store profile data. Tokens and a local upload log are stored only on
the account holder's computer, in a private folder; there are no servers or cloud copies. Data is shared with no one
other than TikTok, over HTTPS, and is never sold or used for advertising or analytics. Access tokens expire after 2
hours and refresh tokens after 180 days. Authorization can be revoked at any time in TikTok's settings, and local data
is deleted by removing the tool's folder. This website uses no cookies or analytics of its own; it is hosted on
Cloudflare. Contact: the email address in the footer of this page.
