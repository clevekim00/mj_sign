# Glossar

[한국어](../ko/GLOSSARY.md) · [English](../en/GLOSSARY.md) · [日本語](../ja/GLOSSARY.md) · [简体中文](../zh/GLOSSARY.md) · [Français](../fr/GLOSSARY.md) · **Deutsch** · [Español](../es/GLOSSARY.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

[Grundidee](CORE_IDEA.md) · [Architektur](PROJECT_ARCHITECTURE.md) · [Beispiele](SAMPLES.md) · [Barrierefreiheit prüfen](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

| Begriff | Bedeutung in diesem Projekt |
| --- | --- |
| **LinguaSign** | Das Produkt zur Eingabe von Gebärden und zur Prüfung der Textvorschläge. |
| **SignBridge** | Die Plattform, die Apps mit Erkennungsmodellen verbindet. |
| **SignInputKit** | Das Entwicklungspaket für die Eingabe von Gebärden in Apps. |
| **KSL · ASL** | Koreanische und Amerikanische Gebärdensprache sind eigenständige Sprachen. Eine übersetzte Oberfläche sagt nichts über die unterstützte Erkennung aus. |
| **STT · Sign to Text** | In diesem Projekt die Umwandlung von Gebärden in Textvorschläge. |
| **ASR · Automatic Speech Recognition** | Wandelt gesprochene Sprache in Text um. Bei einem Sprachbefehl muss die App zusätzlich die Aktion ausführen. |
| **TTS · Text to Speech** | Liest Text auf Wunsch vor. |
| **Sign to Speech** | Liest den durch Gebärden eingegebenen Text nach Prüfung per TTS vor. |
| **Landmark** | Im Webbeispiel die aus dem Video gewonnenen Koordinaten von Punkten wie den Fingergelenken. |
| **DTW · Dynamic Time Warping** | Gleicht zeitliche Unterschiede aus, um Bewegungen auch bei unterschiedlichem Tempo mit einer Aufnahme zu vergleichen. |
| **LLM · Large Language Model** | Optionales Modell zur Textüberarbeitung nach der Erkennung. Auf diesem Weg erhält es Text. |
| **Mock** | Simulierte Antwort für Integrationstests. Sie sagt nichts über die Erkennungsleistung aus. |
