# Revisión y prioridades de mejora

[한국어](../ko/REVIEW_AND_ENHANCEMENT_PLAN.md) · [English](../en/REVIEW_AND_ENHANCEMENT_PLAN.md) · [日本語](../ja/REVIEW_AND_ENHANCEMENT_PLAN.md) · [简体中文](../zh/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Français](../fr/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Deutsch](../de/REVIEW_AND_ENHANCEMENT_PLAN.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

El vocabulario personal de la web compara movimientos con signos aislados de la lengua de signos coreana que tú registras. Los siete perfiles del servidor devuelven respuestas simuladas por defecto. El proyecto no incluye modelos entrenados para traducir conversaciones continuas.

## P1 · WebSocket · LLM

Separa estados, errores y resultados. Verifica que estados y simulaciones queden fuera del campo. Limita la revisión automática a resultados reales finales con confianza suficiente. Conserva el original si falla.

## P2 · Flutter · MediaPipe

Prueba en un dispositivo el extractor, permisos denegados, cambio de cámara, pérdida de fotogramas y cierre de sesión.

## P3 · Kafka · RabbitMQ

Supervisa por separado el intermediario y la inferencia. Comprueba envío y recepción, y busca duplicados tras la recuperación.

[Ejecutar los ejemplos web y móviles](SAMPLES.md) · [Operación y verificación](OPERATIONS.md) · [Accesibilidad y evaluación](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

---

**Documentos originales**
[docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md](../../../docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md)
