# Presentación de LinguaSign

[한국어](../ko/PROJECT_PROMOTION.md) · [English](../en/PROJECT_PROMOTION.md) · [日本語](../ja/PROJECT_PROMOTION.md) · [简体中文](../zh/PROJECT_PROMOTION.md) · [Français](../fr/PROJECT_PROMOTION.md) · [Deutsch](../de/PROJECT_PROMOTION.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

**A medida que se extiende el uso de los comandos de voz, las personas sordas y las demás personas que signan deberían poder realizar las mismas tareas en su propia lengua.**

[Idea central](CORE_IDEA.md) · [Arquitectura](PROJECT_ARCHITECTURE.md) · [Ejemplos](SAMPLES.md) · [Glosario](GLOSSARY.md)

**Por qué puse un botón para signar junto al micrófono**

Al ver el micrófono del chat, me pregunté por qué podía dictar un mensaje y no podía signarlo. Cuando un servicio solo admite la voz, las personas sordas que se comunican en lengua de signos pueden quedarse fuera de la conversación. Pensé en la tristeza o la rabia que podría causar esa exclusión.

Para mí, lo justo es que todos tengamos las mismas oportunidades de participar en nuestra propia lengua, tanto si hablamos como si signamos. Quería contribuir, aunque fuera un poco. Así nació LinguaSign, empezando por el campo de mensajes.

Para mí, una experiencia equitativa permite completar la tarea sin ayuda. Eso incluye dar una orden en lengua de signos, comprobar en pantalla qué ha entendido la aplicación y corregirla o cancelarla.

LinguaSign añade al campo de mensajes dos botones para signar o dictar. Revisa la palabra sugerida, edita el mensaje y decide si quieres que el dispositivo lo lea en voz alta.

Registra un saludo habitual. Al repetir el signo, revisa la sugerencia e insértala en el mensaje. Puedes editar cada palabra antes de leerlo en voz alta.

El vocabulario personal de la web compara movimientos con signos aislados de la lengua de signos coreana que tú registras. Los siete perfiles del servidor devuelven respuestas simuladas por defecto. El proyecto no incluye modelos entrenados para traducir conversaciones continuas.

## Ejemplos

[Ejemplos](SAMPLES.md) · [Servidor de vídeo de lengua de signos](../../../sample/backend/model_server/sign_video/README.md) · [Entrada web](../../../sample/backend/web_app/README.md)

Ambos ejemplos ofrecen siete idiomas de interfaz. Cambiar el idioma de la pantalla mantiene la lengua de signos, la voz y el perfil de servidor elegidos.

## React · Capacitor · Flutter

Los ejemplos sirven para integrar un chat o un buscador. Prueba el vocabulario personal en la web y explora los controles y el tratamiento de resultados en la aplicación.

[Escribir mensajes con signos o dictado](SIGN_INPUT_GUIDE.md) · [Ejecutar los ejemplos web y móviles](SAMPLES.md) · [Integración del campo y referencia de API y SPI](API_SPI_REFERENCE.md) · [Borradores para redes sociales](SOCIAL_POSTS.md)

---

**Documentos originales**
[docs/embedded/PROJECT_PROMOTION_EN.md](../../../docs/embedded/PROJECT_PROMOTION_EN.md) · [docs/embedded/PROJECT_PROMOTION_KO.md](../../../docs/embedded/PROJECT_PROMOTION_KO.md)
