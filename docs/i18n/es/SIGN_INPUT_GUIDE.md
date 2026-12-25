# Escribir mensajes con signos o dictado

[한국어](../ko/SIGN_INPUT_GUIDE.md) · [English](../en/SIGN_INPUT_GUIDE.md) · [日本語](../ja/SIGN_INPUT_GUIDE.md) · [简体中文](../zh/SIGN_INPUT_GUIDE.md) · [Français](../fr/SIGN_INPUT_GUIDE.md) · [Deutsch](../de/SIGN_INPUT_GUIDE.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

**A medida que se extiende el uso de los comandos de voz, las personas sordas y las demás personas que signan deberían poder realizar las mismas tareas en su propia lengua.**

[Idea central](CORE_IDEA.md) · [Arquitectura](PROJECT_ARCHITECTURE.md) · [Ejemplos](SAMPLES.md) · [Glosario](GLOSSARY.md)

LinguaSign añade al campo de mensajes dos botones para signar o dictar. Revisa la palabra sugerida, edita el mensaje y decide si quieres que el dispositivo lo lea en voz alta.

El vocabulario personal de la web compara movimientos con signos aislados de la lengua de signos coreana que tú registras. Los siete perfiles del servidor devuelven respuestas simuladas por defecto. El proyecto no incluye modelos entrenados para traducir conversaciones continuas.

## Inicio rápido

Ejecuta cada bloque en una terminal independiente desde la raíz del repositorio.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Entrada web](http://localhost:5173/input.html?lang=es) · [Estudio](http://localhost:5173/?lang=es) · [Vite](../../../sample/backend/web_app/README.md)

Ambos ejemplos ofrecen siete idiomas de interfaz. Cambiar el idioma de la pantalla mantiene la lengua de signos, la voz y el perfil de servidor elegidos.

Usa Node 24 y abre la dirección localhost que muestra Vite. En otro dispositivo, usa HTTPS para acceder a la cámara. Al iniciar por primera vez se descargan el modelo de MediaPipe y los archivos WASM.

## Registrar un signo con la cámara

1. Elige la entrada de signos en el vocabulario personal, permite el acceso a la cámara y mantén ambas manos en el encuadre.
2. Escribe una etiqueta como «gracias» e inicia la grabación. Espera un segundo y realiza el signo durante dos segundos. Puedes guardar varios ejemplos por palabra.
3. Pulsa reconocer y repite el signo. Al aceptar una sugerencia, se inserta en el cursor o sustituye la selección. Puedes omitir las coincidencias incorrectas.
4. Detén la cámara y toca el micrófono para dictar una vez. Revisa el texto y toca el altavoz para escucharlo. Vuelve a pulsarlo para detener la lectura.

## Usar un archivo de vídeo

Registra un vídeo de unos dos segundos con un solo signo y prueba con otra grabación. Se usan entre 8 y 32 fotogramas con seguimiento de manos y se detiene al llegar a 32. El algoritmo DTW compara la forma de las manos y la trayectoria de las muñecas. Repite la toma si las manos se ocultan o hay dudas.

## 한국어 ↔ Español

| 한국어 | Español |
| --- | --- |
| 내 한국수어 단어장 | Mi vocabulario KSL |
| 수어 입력 | Signar |
| 동작 등록 | Guardar signo |
| 단어 인식 | Reconocer palabra |
| 영상으로 등록 | Guardar desde vídeo |
| 영상에서 인식 | Reconocer en vídeo |
| 후보 넣기 | Insertar |
| 음성 입력 | Dictar |
| 읽어주기 | Leer en voz alta |
| 서버 인식 | Reconocimiento en servidor |
| 영상 열기 | Abrir vídeo |

## Datos y permisos

Se guardan hasta 60 ejemplos en memoria. Toca una palabra para borrar sus ejemplos. Recargar o cambiar de modo los borra todos. En modo servidor, elige el idioma y abre la cámara o un archivo. Espera la última respuesta antes de cerrar. Una captura nueva borra las sugerencias pendientes.

El modo personal procesa las coordenadas en el dispositivo. El servidor de reconocimiento recibe coordenadas de manos, sesión e idioma. El vídeo y el audio permanecen en el dispositivo. El botón de síntesis de signos envía texto al servidor. El dictado y la lectura pueden usar servicios externos del dispositivo o navegador.

[Demostración del servidor y la aplicación](SIGN_GEMMA_APP_DEMO.md) · [Integración del campo y referencia de API y SPI](API_SPI_REFERENCE.md) · [Revisión del texto con MJ Hub](LLM.md) · [Generar movimientos de signos a partir de texto o voz](SIGN_SYNTHESIS_DESIGN.md)

---

**Documentos originales**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
