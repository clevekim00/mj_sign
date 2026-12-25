# Glosario

[한국어](../ko/GLOSSARY.md) · [English](../en/GLOSSARY.md) · [日本語](../ja/GLOSSARY.md) · [简体中文](../zh/GLOSSARY.md) · [Français](../fr/GLOSSARY.md) · [Deutsch](../de/GLOSSARY.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

[Idea central](CORE_IDEA.md) · [Arquitectura](PROJECT_ARCHITECTURE.md) · [Ejemplos](SAMPLES.md) · [Evaluación de accesibilidad](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

| Término | Significado en este proyecto |
| --- | --- |
| **LinguaSign** | El producto que permite signar y revisar el texto sugerido. |
| **SignBridge** | La plataforma que conecta las aplicaciones con los modelos de reconocimiento. |
| **SignInputKit** | El kit de desarrollo para integrar la entrada en lengua de signos en una aplicación. |
| **KSL · ASL** | La lengua de signos coreana y la estadounidense son lenguas distintas. Traducir la interfaz no añade compatibilidad con su reconocimiento. |
| **STT · Sign to Text** | En este proyecto, conversión de signos en propuestas de texto. |
| **ASR · Automatic Speech Recognition** | Transcripción del habla. Para ejecutar un comando de voz, la aplicación también debe realizar la acción solicitada. |
| **TTS · Text to Speech** | Lectura del texto en voz alta a petición del usuario. |
| **Sign to Speech** | Lectura mediante TTS del texto introducido en lengua de signos una vez revisado. |
| **Landmark** | Coordenadas de puntos de la mano, como las articulaciones de los dedos, que se extraen del vídeo en el ejemplo web. |
| **DTW · Dynamic Time Warping** | Alinea los movimientos en el tiempo para compararlos con un ejemplo grabado aunque cambie la velocidad. |
| **LLM · Large Language Model** | Modelo opcional que revisa el texto tras el reconocimiento. En esta vía recibe texto. |
| **Mock** | Respuesta simulada para probar la integración. No mide el reconocimiento de signos. |
