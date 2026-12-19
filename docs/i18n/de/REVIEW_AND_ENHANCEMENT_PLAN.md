# Technische Prüfung und Prioritäten

[한국어](../ko/REVIEW_AND_ENHANCEMENT_PLAN.md) · [English](../en/REVIEW_AND_ENHANCEMENT_PLAN.md) · [日本語](../ja/REVIEW_AND_ENHANCEMENT_PLAN.md) · [简体中文](../zh/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Français](../fr/REVIEW_AND_ENHANCEMENT_PLAN.md) · **Deutsch** · [Español](../es/REVIEW_AND_ENHANCEMENT_PLAN.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

Das persönliche Wörterbuch im Web vergleicht Handbewegungen mit selbst erfassten Einzelgebärden der Koreanischen Gebärdensprache. Die sieben Serverprofile liefern standardmäßig simulierte Antworten. Trainierte Modelle für fortlaufendes Gebärden sind nicht enthalten.

## P1 · WebSocket · LLM

Trennen Sie Status, Fehler und Ergebnis. Prüfen Sie, dass Status und Simulationen nicht im Feld landen. Beschränken Sie automatische Korrekturen auf echte Endergebnisse oberhalb der Vertrauensschwelle. Behalten Sie bei Fehlern das Original.

## P2 · Flutter · MediaPipe

Testen Sie am Gerät den Extraktor, verweigerte Berechtigungen, Kamerawechsel, Bildverluste und Sitzungsende.

## P3 · Kafka · RabbitMQ

Überwachen Sie Broker und Inferenz getrennt. Testen Sie Versand und Empfang und prüfen Sie nach Wiederanlauf auf Duplikate.

[Web- und App-Beispiele ausführen](SAMPLES.md) · [Betrieb und Prüfung](OPERATIONS.md) · [Barrierefreiheit und Evaluation](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

---

**Originaldokumente**
[docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md](../../../docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md)
