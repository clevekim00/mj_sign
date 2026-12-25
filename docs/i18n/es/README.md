# Guía de SignBridge

[한국어](../ko/README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · [简体中文](../zh/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · **Español**

[SignBridge](../../../README_es.md)

**A medida que se extiende el uso de los comandos de voz, las personas sordas y las demás personas que signan deberían poder realizar las mismas tareas en su propia lengua.**

[Idea central](CORE_IDEA.md) · [Arquitectura](PROJECT_ARCHITECTURE.md) · [Ejemplos](SAMPLES.md) · [Glosario](GLOSSARY.md)

LinguaSign añade al campo de mensajes dos botones para signar o dictar. Revisa la palabra sugerida, edita el mensaje y decide si quieres que el dispositivo lo lea en voz alta.

El vocabulario personal de la web compara movimientos con signos aislados de la lengua de signos coreana que tú registras. Los siete perfiles del servidor devuelven respuestas simuladas por defecto. El proyecto no incluye modelos entrenados para traducir conversaciones continuas.

Ambos ejemplos ofrecen siete idiomas de interfaz. Cambiar el idioma de la pantalla mantiene la lengua de signos, la voz y el perfil de servidor elegidos. Los idiomas de dictado y lectura en voz alta dependen del navegador y del dispositivo.

[guía de entrada](SIGN_INPUT_GUIDE.md) · [Ejemplos](SAMPLES.md)

## Inicio rápido

Ejecuta cada bloque en una terminal independiente desde la raíz del repositorio.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Abre la dirección local del terminal, permite el acceso a la cámara y registra un signo en tu vocabulario. Este ejercicio funciona sin servidor de modelos.

## Entrada y ejemplos

- [Escribir mensajes con signos o dictado](SIGN_INPUT_GUIDE.md)
- [Ejecutar los ejemplos web y móviles](SAMPLES.md)
- [Alternar entre reconocimiento local y remoto](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [Demostración del servidor y la aplicación](SIGN_GEMMA_APP_DEMO.md)

## Integración y protocolos

- [Arquitectura del sistema](PROJECT_ARCHITECTURE.md)
- [Integración del campo y referencia de API y SPI](API_SPI_REFERENCE.md)
- [Transmisión y recuperación de errores](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [Protocolo del servidor de modelos](MODEL_PROTOCOL.md)

## Idiomas, modelos y operación

- [Añadir un idioma y un modelo](LANGUAGE_MODEL_GUIDE.md)
- [Revisión del texto con MJ Hub](LLM.md)
- [Generar movimientos de signos a partir de texto o voz](SIGN_SYNTHESIS_DESIGN.md)
- [Operación y verificación](OPERATIONS.md)

## Evaluación e historial de diseño

- [Revisión y prioridades de mejora](REVIEW_AND_ENHANCEMENT_PLAN.md)
- [Accesibilidad y evaluación](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [Notas de investigación sobre SignGemma](SIGN_GEMMA_RESEARCH.md)
- [Propuesta inicial para Gemma 2](PROMPT_LLM_INTEGRATION.md)

## Presentación y difusión

- [Presentación de LinguaSign](PROJECT_PROMOTION.md)
- [Borradores para redes sociales](SOCIAL_POSTS.md)

---

**Documentos originales**
[docs/README.md](../../../docs/README.md) · [docs/backend/README.md](../../../docs/backend/README.md) · [docs/embedded/README.md](../../../docs/embedded/README.md)
