# Grundidee

[한국어](../ko/CORE_IDEA.md) · [English](../en/CORE_IDEA.md) · [日本語](../ja/CORE_IDEA.md) · [简体中文](../zh/CORE_IDEA.md) · [Français](../fr/CORE_IDEA.md) · **Deutsch** · [Español](../es/CORE_IDEA.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

[Architektur](PROJECT_ARCHITECTURE.md) · [Beispiele](SAMPLES.md) · [Glossar](GLOSSARY.md)

SignBridge stellt Modelle zur Gebärdenspracherkennung über eine API bereit. Apps senden Videos oder Koordinaten von Bewegungspunkten und erhalten Textvorschläge zur Prüfung.

[Modelle zur Gebärdenspracherkennung bereitstellen](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

**Je mehr sich per Sprachbefehl erledigen lässt, desto wichtiger ist es, dass gehörlose Menschen und alle anderen, die gebärden, dieselben Aufgaben in ihrer eigenen Sprache erledigen können.**

Ein kurzer Satz genügt, um einen Timer zu stellen. Wer dafür mehrere Menüs öffnen muss, hat trotz gleicher Funktion mehr Aufwand. Ich habe SignBridge gestartet, um diesen Unterschied zu verringern.

## Was passiert, wenn die App zehn statt fünf Minuten erkennt?

Unser Ziel ist, dass du die gewünschte Zeit gebärden und auf dem Bildschirm prüfen kannst. Vor dem Start sollst du die Zahl korrigieren oder den Vorgang abbrechen können. Auch das Ende der Zeit soll sichtbar sein.

## Was du heute ausprobieren kannst

Das Webbeispiel vergleicht Handbewegungen mit einzelnen Gebärden der Koreanischen Gebärdensprache, die du selbst aufnimmst. Du kannst einen Vorschlag auswählen, den Text ändern und ihn auf Wunsch vorlesen lassen. Das Beispiel steuert keine Geräte und übersetzt keine fortlaufenden Gespräche.

## [Barrierefreiheit prüfen](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

Prüfe gemeinsam mit gehörlosen Menschen und anderen, die gebärden, ob sie dieselbe Aufgabe ohne Sprechen oder Hören selbstständig abschließen können. Wie viele Schritte braucht eine Korrektur? Fällt das Ergebnis auf?
