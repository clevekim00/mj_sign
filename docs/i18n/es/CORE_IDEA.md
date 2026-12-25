# Idea central

[한국어](../ko/CORE_IDEA.md) · [English](../en/CORE_IDEA.md) · [日本語](../ja/CORE_IDEA.md) · [简体中文](../zh/CORE_IDEA.md) · [Français](../fr/CORE_IDEA.md) · [Deutsch](../de/CORE_IDEA.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

[Arquitectura](PROJECT_ARCHITECTURE.md) · [Ejemplos](SAMPLES.md) · [Glosario](GLOSSARY.md)

SignBridge ofrece modelos de reconocimiento de lengua de signos mediante una API. Las aplicaciones envían vídeos o coordenadas de puntos clave y reciben texto para que lo revise el usuario.

[Servicio de modelos de reconocimiento de signos](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

**A medida que se extiende el uso de los comandos de voz, las personas sordas y las demás personas que signan deberían poder realizar las mismas tareas en su propia lengua.**

Si basta una frase para poner un temporizador con la voz, pero quien signa tiene que recorrer varios menús, la misma función exige más esfuerzo. Empecé SignBridge para reducir esa diferencia.

## ¿Qué pasa si la aplicación entiende diez minutos en vez de cinco?

El objetivo es poder pedir un temporizador en lengua de signos, comprobar la duración en pantalla y corregir la cifra o cancelar antes de empezar. También debería haber un aviso visual cuando termine el tiempo.

## Qué puedes probar hoy

El ejemplo web compara los movimientos de las manos con signos aislados que tú registras en lengua de signos coreana. Puedes elegir una sugerencia, editar el mensaje y decidir si se lee en voz alta. El ejemplo no controla dispositivos ni interpreta conversaciones continuas.

## [Evaluación de accesibilidad](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

Prueba la misma tarea con personas sordas y otras personas que signan. ¿Pueden completarla sin ayuda y sin tener que hablar ni escuchar? ¿Cuántos pasos requiere corregir un error? ¿Se percibe el resultado?
