# Nachrichten mit Gebärden oder Diktat schreiben

[한국어](../ko/SIGN_INPUT_GUIDE.md) · [English](../en/SIGN_INPUT_GUIDE.md) · [日本語](../ja/SIGN_INPUT_GUIDE.md) · [简体中文](../zh/SIGN_INPUT_GUIDE.md) · [Français](../fr/SIGN_INPUT_GUIDE.md) · **Deutsch** · [Español](../es/SIGN_INPUT_GUIDE.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

**Je mehr sich per Sprachbefehl erledigen lässt, desto wichtiger ist es, dass gehörlose Menschen und alle anderen, die gebärden, dieselben Aufgaben in ihrer eigenen Sprache erledigen können.**

[Grundidee](CORE_IDEA.md) · [Architektur](PROJECT_ARCHITECTURE.md) · [Beispiele](SAMPLES.md) · [Glossar](GLOSSARY.md)

LinguaSign ergänzt das Nachrichtenfeld um Tasten für Gebärden und Spracheingabe. Prüfen Sie den Wortvorschlag, bearbeiten Sie den Text und lassen Sie ihn bei Bedarf vorlesen.

Das persönliche Wörterbuch im Web vergleicht Handbewegungen mit selbst erfassten Einzelgebärden der Koreanischen Gebärdensprache. Die sieben Serverprofile liefern standardmäßig simulierte Antworten. Trainierte Modelle für fortlaufendes Gebärden sind nicht enthalten.

## Schnellstart

Führen Sie jeden Block in einem eigenen Terminal im Stammverzeichnis des Repositorys aus.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Web-Eingabefeld](http://localhost:5173/input.html?lang=de) · [Studio](http://localhost:5173/?lang=de) · [Vite](../../../sample/backend/web_app/README.md)

Beide Beispiele bieten sieben Anzeigesprachen. Beim Wechsel bleiben Gebärdensprache, Stimme und Serverprofil erhalten.

Verwenden Sie Node 24 und öffnen Sie die von Vite angezeigte localhost-Adresse. Auf anderen Geräten erfordert die Kamera HTTPS. Beim ersten Start lädt der Browser das MediaPipe-Modell und die WASM-Dateien herunter.

## Eine Gebärde aufnehmen

1. Wählen Sie im persönlichen Wörterbuch die Gebärdeneingabe, erlauben Sie den Kamerazugriff und halten Sie beide Hände im Bild.
2. Geben Sie eine Bezeichnung wie „Danke“ ein und starten Sie die Aufnahme. Nach einer Sekunde haben Sie zwei Sekunden für die Gebärde. Pro Wort sind mehrere Beispiele möglich.
3. Starten Sie die Erkennung und wiederholen Sie die Gebärde. Der Vorschlag wird am Cursor eingefügt oder ersetzt die Auswahl. Überspringen Sie falsche Treffer.
4. Stoppen Sie die Kamera und tippen Sie zum Diktieren auf das Mikrofon. Prüfen Sie den Text. Die Lautsprechertaste startet und stoppt die Wiedergabe.

## Videodateien verwenden

Registrieren Sie einen etwa zwei Sekunden langen Clip mit einer Gebärde und testen Sie eine andere Aufnahme. Das Verfahren nutzt 8 bis 32 Bilder mit erkannten Händen und stoppt bei 32. DTW vergleicht Handformen und die Bewegung der Handgelenke. Wiederholen Sie die Aufnahme bei verdeckten Händen oder mehrdeutigen Treffern.

## 한국어 ↔ Deutsch

| 한국어 | Deutsch |
| --- | --- |
| 내 한국수어 단어장 | Mein KSL-Wörterbuch |
| 수어 입력 | Gebärden |
| 동작 등록 | Gebärde speichern |
| 단어 인식 | Wort erkennen |
| 영상으로 등록 | Aus Video speichern |
| 영상에서 인식 | Im Video erkennen |
| 후보 넣기 | Einfügen |
| 음성 입력 | Diktieren |
| 읽어주기 | Vorlesen |
| 서버 인식 | Servererkennung |
| 영상 열기 | Video öffnen |

## Daten und Berechtigungen

Bis zu 60 Beispiele bleiben im Arbeitsspeicher. Tippen Sie auf ein Wort, um dessen Beispiele zu löschen. Neuladen oder Moduswechsel löscht alle. Wählen Sie im Servermodus die Sprache und öffnen Sie Kamera oder Datei. Warten Sie vor dem Schließen auf die letzte Antwort. Eine neue Aufnahme löscht offene Vorschläge.

Im persönlichen Modus bleiben Koordinaten auf dem Gerät. Die Servererkennung überträgt Handkoordinaten, Sitzungs- und Sprachdaten. Bild und Ton bleiben lokal. Die separate Gebärdensynthese sendet Text an den Server. Diktat und Vorlesen können je nach Gerät oder Browser externe Dienste nutzen.

[Server und App ausprobieren](SIGN_GEMMA_APP_DEMO.md) · [Eingabefeld und API/SPI-Referenz](API_SPI_REFERENCE.md) · [Textkorrektur mit MJ Hub](LLM.md) · [Gebärden aus Text oder Sprache erzeugen](SIGN_SYNTHESIS_DESIGN.md)

---

**Originaldokumente**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
