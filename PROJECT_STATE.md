# Estado del Proyecto — Calendario de Adviento 2026

> **Propósito:** Nota de traspaso para retomar el trabajo desde otra PC sin perder contexto.

## Qué ya está terminado y subido en `origin/main`

1. **Día 24 ("Nochebuena") — Foto de pareja**
   - Commit `3e168ba`
   - Foto navideña realista de **Dani y Anielka** en `private/media/dani-anielka-navidad.jpg`.
   - *Opcional pendiente:* cambiar sobrecamisa camello de Dani por prenda más elegante/navideña si se desea.

2. **Día 23 ("Aunque estemos lejos") — Mini Álbum estilo Spotify + Tocadiscos + 3 covers masterizados**
   - **Carátula del álbum en el modal (`.alb-card`):** Portada SVG ilustrada a mano (*"Para mi niña · Mini álbum · 2026"*, cero emojis) con vinilo asomándose atrás. Al tocar la portada arranca directo en la primera canción y navega entre las 3 dentro del reproductor (auto-avance tipo Spotify).
   - **Intro de tocadiscos en pantalla completa (`.vt-intro`):** El vinilo con surcos se desliza fuera de la funda, entra el tocadiscos, el palito/aguja (`z-index: 4`) baja encima del disco girando y hace fade al modo videoclip.
   - **Reproductor en pantalla completa (`.la-cinema`, 60 FPS GPU-only):**
     - Volumen inicial **`25%`** con botón mute y barra deslizante (`localStorage: adv_alb_vol_v2`).
     - Barra de progreso táctil arrastrable (`pointerdown/move/up`).
     - Botón `×` pausa el audio, limpia timers y restaura la música de fondo.
     - Ondas de sonido reactivas más altas (`28px`) ajustadas a frecuencias medias/bajas.
     - Transición panorámica horizontal del cielo (`Luna → Marte → Estrella/Supernova → Nebulosa`), estrellas moviéndose en parallax y fade real de degradados de doble capa (`2.6 s`).
   - **Tracks incluidos:**
     1. **`Te amo y más`** (`private/media/te-amo-y-mas.mp3`, `3.68 MB`) — Tema `love` (Luna, pétalos dorado-rosados, halo de corazón tipo vela).
     2. **`Vámonos a Marte`** (`private/media/vamonos-a-marte.mp3`, `3.99 MB`, `-14 LUFS`, `shift=-0.715s`, `41` ajustes sutiles + fix exacto `E3` en *"que tú y yoo"*, reverb cálido plate de madera, EQ tipo pared delgada `3.4 kHz`) — Tema `mars` (Marte rojizo sin anillos, constelación SVG autodibujada en `1:25`, horizonte marciano).
     3. **`Eres`** (`private/media/eres.mp3`, `6.23 MB`, `-19 LUFS`, recorte de `7.8 s` de silencio inicial, sincronización por sección `+4.78 s / +4.58 s / +4.22 s / +4.20 s`, `115` ajustes naturales por armonía incl. *"sin razón"* y *"aquí estoy a tu lado"*, coro de 4 voces estéreo, banda detrás de pared delgada `2.6 kHz`, voz con presencia brillante `6.2 kHz`, ambiente estéreo multi-tap limpio) — Tema `eres` (Estrella → explosión de **Supernova** con destello, 3 ondas expansivas y picos tipo JWST → **Nebulosa espacial esculpida** SVG).

## Próximo paso opcional
- Si el usuario graba **`Until I Found You (Ani)`** (cambiando *"Georgia"* por *"Ani"*), agregarla como Track 4 al mini álbum en `private/days.js` y añadir su tema en `SKY_GRAD` / `.lc-sky-pan`.
- Si consigue los crudos de *Te amo y más* o la re-graba en Audacity, afinarla más con el mismo pipeline.

## Nota sobre archivos locales NO subidos al repo
Los siguientes archivos se mantienen **solo locales** (no se suben para mantener el repo limpio):
- `private/media/voz-marte.wav`, `private/media/eres-voz.wav`
- `private/media/Cafe Tacuba - Eres (Versión Karaoke).mp3`
- `private/media/Vámonos a Marte Kevin Kaarl Instrumental.mp3`
- `private/media/UNTIL I FOUND YOU - Stephen Sanchez & Em Beihold (Karaoke Version).mp3`
- `chat/`, `chats/`, `dist/`
