# SignBridge-Handbuch

[한국어](../ko/README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · [简体中文](../zh/README.md) · [Français](../fr/README.md) · **Deutsch** · [Español](../es/README.md)

[SignBridge](../../../README_de.md)

**Je mehr sich per Sprachbefehl erledigen lässt, desto wichtiger ist es, dass gehörlose Menschen und alle anderen, die gebärden, dieselben Aufgaben in ihrer eigenen Sprache erledigen können.**

[Grundidee](CORE_IDEA.md) · [Architektur](PROJECT_ARCHITECTURE.md) · [Beispiele](SAMPLES.md) · [Glossar](GLOSSARY.md)

LinguaSign ergänzt das Nachrichtenfeld um Tasten für Gebärden und Spracheingabe. Prüfen Sie den Wortvorschlag, bearbeiten Sie den Text und lassen Sie ihn bei Bedarf vorlesen.

Das persönliche Wörterbuch im Web vergleicht Handbewegungen mit selbst erfassten Einzelgebärden der Koreanischen Gebärdensprache. Die sieben Serverprofile liefern standardmäßig simulierte Antworten. Trainierte Modelle für fortlaufendes Gebärden sind nicht enthalten.

Beide Beispiele bieten sieben Anzeigesprachen. Beim Wechsel bleiben Gebärdensprache, Stimme und Serverprofil erhalten. Verfügbare Sprachen für Diktat und Vorlesen hängen von Browser und Gerät ab.

[Eingabehilfe](SIGN_INPUT_GUIDE.md) · [Beispiele](SAMPLES.md)

## Schnellstart

Führen Sie jeden Block in einem eigenen Terminal im Stammverzeichnis des Repositorys aus.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Öffnen Sie die lokale Adresse aus dem Terminal, erlauben Sie die Kamera und nehmen Sie eine Gebärde ins persönliche Wörterbuch auf. Dafür ist kein Modellserver erforderlich.

## Eingabe und Beispiele

- [Nachrichten mit Gebärden oder Diktat schreiben](SIGN_INPUT_GUIDE.md)
- [Web- und App-Beispiele ausführen](SAMPLES.md)
- [Zwischen lokaler Erkennung und Server wechseln](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [Server und App ausprobieren](SIGN_GEMMA_APP_DEMO.md)

## Integration und Protokolle

- [Systemarchitektur](PROJECT_ARCHITECTURE.md)
- [Eingabefeld und API/SPI-Referenz](API_SPI_REFERENCE.md)
- [Streaming und Fehlerbehebung](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [Protokoll des Modellservers](MODEL_PROTOCOL.md)

## Sprachen, Modelle und Betrieb

- [Sprache und Modell hinzufügen](LANGUAGE_MODEL_GUIDE.md)
- [Textkorrektur mit MJ Hub](LLM.md)
- [Gebärden aus Text oder Sprache erzeugen](SIGN_SYNTHESIS_DESIGN.md)
- [Betrieb und Prüfung](OPERATIONS.md)

## Evaluation und Entwürfe

- [Technische Prüfung und Prioritäten](REVIEW_AND_ENHANCEMENT_PLAN.md)
- [Barrierefreiheit und Evaluation](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [Recherche zu SignGemma](SIGN_GEMMA_RESEARCH.md)
- [Ursprünglicher Gemma-2-Auftrag](PROMPT_LLM_INTEGRATION.md)

## Projekt und Öffentlichkeitsarbeit

- [LinguaSign kennenlernen](PROJECT_PROMOTION.md)
- [Entwürfe für soziale Medien](SOCIAL_POSTS.md)

---

**Originaldokumente**
[docs/README.md](../../../docs/README.md) · [docs/backend/README.md](../../../docs/backend/README.md) · [docs/embedded/README.md](../../../docs/embedded/README.md)
