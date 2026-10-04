# GRABACIONES — videos pendientes para la landing

La landing tiene **2 contenedores de video** listos (sección "Qué hace", clase `.video-slot`,
aspecto 16:9). Hoy muestran un placeholder; al tener los archivos, reemplazar cada `.video-ph`
por:

```html
<video controls preload="none" poster="poster-panel.jpg" width="1280" height="720">
  <source src="video-panel.mp4" type="video/mp4">
</video>
```

(`preload="none"` + `poster` obligatorios: el video NO debe pesar en la carga inicial.)

## Specs comunes

- **Formato:** MP4, códec H.264 (perfil High), audio AAC o sin audio.
- **Resolución:** 1920×1080 (o 1280×720 si el peso se dispara). 30 fps.
- **Peso objetivo:** < 8 MB por video (comprimir con HandBrake o `ffmpeg -crf 26`).
- **Poster:** captura JPG del primer frame útil, ~100 KB, misma resolución.
- **Sin música de stock.** Si hay voz, español colombiano natural.

## Video 1 — "El panel en uso" (pantalla del dashboard)

- **Duración sugerida:** 45–60 segundos.
- **Qué grabar (captura de pantalla del dashboard real, `localhost:3000` con la org demo):**
  1. Vista de **Chats**: una conversación real de WhatsApp llegando, el bot respondiendo.
  2. Pausar el bot en un chat (`toggle-bot`) y escribir como humano → reactivarlo.
  3. Pestaña **Chatbot → Conocimiento**: el PDF del negocio subido (estado "listo").
  4. Pestaña **Personalidad**: nombre del asistente y tono configurados.
  5. **CRM → Pipeline**: un lead creado automáticamente desde una conversación.
- **Cuidado:** usar SOLO datos de la org demo (Spa Aurora / datos ficticios). Ningún número
  de teléfono real, ningún dato de Supabase prod de terceros.

## Video 2 — "Conversación real" (pantalla de celular)

- **Duración sugerida:** 30–45 segundos. Grabación de pantalla del celular (vertical está bien;
  se encaja en el contenedor 16:9 con fondo del navy #0A1628, o exportar con pillarbox).
- **Guion (es el flujo REAL probado, no actuar capacidades que no existen):**
  1. Cliente escribe "Hola" → consentimiento de datos → "Acepto".
  2. Pregunta un precio que SÍ está en el PDF → el bot responde la cifra exacta.
  3. Pide una cita ("¿tienen disponible el sábado en la mañana?") → el bot ofrece horarios
     reales del calendario.
  4. Confirma → el bot pide nombre → confirmación final.
  5. (Toma B, opcional pero potente) Preguntar algo que NO está en el PDF → el bot responde
     honesto que ese dato lo confirma con el equipo. **Es el diferencial anti-invención.**
- **Cuidado:** desenfocar/ocultar el número del contacto si aparece.

## Dónde van

| Contenedor | Archivo esperado | Poster |
|---|---|---|
| `.video-slot` #1 ("EL PANEL EN USO") | `video-panel.mp4` | `poster-panel.jpg` |
| `.video-slot` #2 ("CONVERSACIÓN REAL") | `video-chat.mp4` | `poster-chat.jpg` |

Subirlos a la raíz del repo `aluna-landing` (GitHub Pages los sirve directo). Si superan
~10 MB, considerar YouTube unlisted + embed `lite-youtube` en su lugar.
