# Estado del Proyecto — Calendario de Adviento 2026

> **Propósito:** Nota de traspaso para retomar el trabajo desde otra PC sin perder contexto.

## Qué ya está terminado y subido en `origin/main`

1. **Día 24 ("Nochebuena") — Foto de pareja**
   - Commit `3e168ba`
   - Se generó una foto navideña realista combinando a **Dani y Anielka** (usando referencias reales de ambos).
   - Guardada en `private/media/dani-anielka-navidad.jpg` y conectada en `private/days.js` (`imageUrl: "media/dani-anielka-navidad.jpg"`).
   - *Opcional pendiente:* el usuario mencionó cambiarle la sobrecamisa camello a Dani por una prenda más elegante/navideña (ej. suéter vino, negro/gris carbón o camisa azul marino), pero no se pudo editar ese día por límite temporal `429 / RESOURCE_EXHAUSTED` del generador de imágenes.

2. **Día 23 ("Aunque estemos lejos") — Cover *"Te amo y más"* + Reproductor videoclip**
   - Commits `c1b7715`, `e12c034`, `763790c`
   - Audio masterizado final en `private/media/te-amo-y-mas.mp3` (`192 kbps`, `-14 LUFS`, `3.68 MB`):
     - Voz original de `PTT-20261223-WA0015.opus` (WhatsApp Opus) recortada en `offset = 3.00 s` (quita el *"Una, dos, ya"*), bloque de *"Ruego a Dios..."* adelantado `-0.20 s` sobre silencio puro.
     - Limpieza de ruido con `noisereduce` (`prop_decrease=0.45`).
     - Afinación natural en toda la canción (`58` micro-ajustes con `pedalboard.PitchShift`, pull ~85%, tope `±0.42` semitonos, `crossfade` coseno de `65 ms`).
     - Cadena vocal optimizada para nota de voz WhatsApp (high-pass `100 Hz`, cortes de caja en `300/580 Hz`, aire/presencia `3.8/7.2 kHz`, compresión `3.5:1`, reverb corto `wet=0.13`, limitador `-2 dB`) + bolsillo EQ en la guitarra (`2.4 kHz` y `9 kHz`).
   - Reproductor romántico en `src/app.js` y `src/styles.css` (`audioStyle: "love"`):
     - **Cero emojis** en el reproductor: solo ilustraciones vectoriales SVG pastel hechas a mano (corazones, flor de cerezo, destellos, nota musical, media luna, audífonos, play/pausa/cerrar).
     - Tarjeta compacta en el modal con vinilo giratorio, badge *"Ponte audífonos bonita"*, ondas de sonido reactivas, preview de letra con glide `translate3d` y botón *"Ver en pantalla completa"*.
     - **Modo pantalla completa tipo videoclip (`.la-cinema`):**
       - Crossfade de **doble capa sin parpadeo** (`lc-slot-a` / `lc-slot-b`) — sin barra/línea de progreso debajo del verso.
       - Pulso visible al ritmo real de la música (`lc-beat`) conectado a Web Audio API (`AnalyserNode`, `fftSize=64`).
       - Fondo morado/vino/dorado con cambio de humor por sección (`verse`, `bridge`, `climax`, `outro`), aurora de degradados radiales, anillos de luz concéntricos, estrellitas parpadeantes y **estrellas fugaces** que salen en los golpes fuertes y en momentos clave (`0:06.5`, `1:02.2`, `1:58.0`, `2:32.0`).
       - **Optimizado a 60 FPS para celular:** sin `filter: blur`, sin `backdrop-filter`, sin `drop-shadow` en partículas, ondas con `transform: scaleY(...)`, `contain: strict`, `translate3d(...)` y menos estrellas/partículas en `< 640px`.

## En qué nos quedamos / Próximo paso

El usuario quiere convertir el **Día 23** en un **mini álbum / playlist de 4 covers dedicados** para Anielka:
1. **Te amo y más** — *LISTA y subida* (`private/media/te-amo-y-mas.mp3`)
2. **Vámonos a Marte** — Kevin Kaarl *(pista ya colocada localmente en `private/media/Vámonos a Marte Kevin Kaarl Instrumental.mp3`; falta grabar la voz)*
3. **Eres** — Café Tacvba *(pista ya colocada localmente en `private/media/Cafe Tacuba - Eres (Versión Karaoke).mp3`; falta grabar la voz)*
4. **Until I Found You (Ani)** — Stephen Sanchez, **cambiando "Georgia" por "Ani"** *(pista ya colocada localmente en `private/media/UNTIL I FOUND YOU - Stephen Sanchez & Em Beihold (Karaoke Version).mp3`; falta grabar la voz; considerar bajar la pista `-2` o `-3` semitonos antes de grabar para el rango vocal de Dani)*

### Perfil vocal medido de Dani (desde `Te amo y más`)
- **Rango cómodo (5%–95%):** `C#3 – D4` (barítono cálido / tenor grave)
- **Punto dulce (25%–75%):** `F3 – A#3`
- **Nota media:** `G3`

### Qué falta hacer en la otra PC
1. Grabar las voces de las 3 canciones (idealmente con **Grabadora de voz / BandLab / Dolby On** en `.m4a` o `.wav` enviado como archivo/documento — no nota de voz de WhatsApp — con audífonos y un `"1, 2, 3, ya"` o aplauso al iniciar).
2. *(Opcional)* Bajar `-2` o `-3` semitonos la pista de *Until I Found You* con `pedalboard.PitchShift` antes de grabarla.
3. Procesar cada canción con el mismo pipeline (recorte, sync, `noisereduce`, afinación suave por nota, cadena vocal + pocket EQ, `ffmpeg loudnorm -14 LUFS`, `192 kbps` MP3).
4. Actualizar `src/app.js` y `src/styles.css` para que `audioStyle: "love"` soporte **múltiples tracks** (playlist/mini álbum en el Día 23 con **Anterior / Siguiente**, selector de canción y sus `audioLyrics` sincronizadas en el modo videoclip de pantalla completa).
5. Verificar con `node --check src/app.js` y `python build.py`, luego hacer commit y push a `origin/main`.

## Herramientas / Stack que estamos usando

- **Build del calendario:** Python + Node (`python build.py` genera `dist/`; `python build.py --preview` para ver los 24 días en local).
- **Audio en la PC:**
  - `FFmpeg 9.1` (`winget install --id Gyan.FFmpeg --exact`)
  - Python packages: `numpy`, `scipy`, `soundfile`, `noisereduce`, `pedalboard` (`pip install numpy scipy soundfile noisereduce pedalboard`)
- **Frontend:** HTML/CSS/JS vanilla (`src/index.html`, `src/styles.css`, `src/app.js`), fuentes Google `Caveat` y `Nunito`, Web Audio API (`AnalyserNode`) para las ondas y pulso real.
- **Deploy:** GitHub `origin/main` → Vercel (con GitHub Action diaria `.github/workflows/daily-deploy.yml`).

## Nota sobre archivos locales NO subidos al repo
Los siguientes archivos están locales en esta PC (no se subieron para mantener el repo limpio):
- `private/media/ANIELKA1.jfif` … `ANIELKA7.jfif` y `DANI1.jfif` … `DANI7.jfif`
- `private/media/PTT-20261223-WA0015.opus`
- `private/media/Te Amo y más. libro de la vida karaoke.mp3`
- `private/media/Cafe Tacuba - Eres (Versión Karaoke).mp3`
- `private/media/Vámonos a Marte Kevin Kaarl Instrumental.mp3`
- `private/media/UNTIL I FOUND YOU - Stephen Sanchez & Em Beihold (Karaoke Version).mp3`
