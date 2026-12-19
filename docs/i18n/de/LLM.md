# Textkorrektur mit MJ Hub

[한국어](../ko/LLM.md) · [English](../en/LLM.md) · [日本語](../ja/LLM.md) · [简体中文](../zh/LLM.md) · [Français](../fr/LLM.md) · **Deutsch** · [Español](../es/LLM.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

Die automatische Korrektur verarbeitet endgültige Texte eines echten Modells ab einem Konfidenzwert von standardmäßig 0,6. Persönliche Beispiele und Diktate werden nicht automatisch weitergeleitet.

## Qwen3 unter macOS starten

[MJ Local LLM Hub · LiteRT](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)

Bereiten Sie den nativen macOS-Build, LiteRT und Qwen3 0.6B im benachbarten Verzeichnis `mj_llm_wapper` vor. Für andere Pfade setzen Sie `MJ_HUB_REPO`. Erstellen Sie das Paket einmal im Projektstamm.

```sh
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

Das Skript prüft die Hashwerte von Bibliothek und Modell und behält vorhandene Pakete bei. Mit `SIGN_LLM_BUNDLE` ändern Sie das Ziel. Das Paket bleibt außerhalb von Git und mobilen Apps. Beide Prozesse verwenden dasselbe Token.

```sh
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
kill "$hub_pid"
```

## Anbieter und Datenübertragung

| Einstellung | Standard | Option |
| --- | --- | --- |
| SIGN_TRANSLATION_PROVIDER | ollama | mj |
| MJ_HUB_URL | http://127.0.0.1:3210 | HTTPS |
| SIGN_TRANSLATION_MODEL | mj-llm/qwen3-0.6b | llm:translator |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | false (local_only) | true (external_allowed) |
| sign.translation.timeout-ms | 5000 | ms |
| sign.translation.refinement-enabled | true | false |

Bewahren Sie Token und Schlüssel auf dem Server auf. Auch mit local_only erhält ein entfernter Hub den Text. Prüfen Sie vor dem Einsatz externer Modelle das Ziel und die Einwilligung.

## POST /api/v2/translate

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}'
```

Übergeben Sie 1–128 nicht leere Stichwörter mit insgesamt höchstens 4096 Zeichen einschließlich Leerzeichen. Leere Einträge führen zu HTTP 400. Lesen Sie `translatedText`. Bei Fehlern, leerer Antwort oder Kürzung durch MJ bleibt der Ausgangstext erhalten. Prüfen Sie Zahlen und Verneinungen vor dem Vorlesen.

[bundle_local_llm_macos.sh](../../../scripts/bundle_local_llm_macos.sh) · [MjLlmProvider.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/MjLlmProvider.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

[Sprache und Modell hinzufügen](LANGUAGE_MODEL_GUIDE.md) · [Ursprünglicher Gemma-2-Auftrag](PROMPT_LLM_INTEGRATION.md)

---

**Originaldokumente**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
