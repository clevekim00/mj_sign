# Glossary

[한국어](../ko/GLOSSARY.md) · **English** · [日本語](../ja/GLOSSARY.md) · [简体中文](../zh/GLOSSARY.md) · [Français](../fr/GLOSSARY.md) · [Deutsch](../de/GLOSSARY.md) · [Español](../es/GLOSSARY.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

[Core idea](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Samples](SAMPLES.md) · [Accessibility testing](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

| Term | Meaning in this project |
| --- | --- |
| **LinguaSign** | The product where people sign and check the suggested text. |
| **SignBridge** | The platform connecting apps to recognition models. |
| **SignInputKit** | The toolkit for adding sign input to an app. |
| **KSL · ASL** | Korean Sign Language and American Sign Language are distinct languages. Translating the interface does not add recognition support. |
| **STT · Sign to Text** | In this project, converting a sign into suggested text. |
| **ASR · Automatic Speech Recognition** | Transcribing speech. A voice command also needs the app to act on the request. |
| **TTS · Text to Speech** | Reading text aloud when the user chooses. |
| **Sign to Speech** | Reading reviewed sign input aloud using TTS. |
| **Landmark** | Coordinates of points such as finger joints extracted from video in the web sample. |
| **DTW · Dynamic Time Warping** | Compares a movement with a recorded example by aligning the sequences even if their speeds differ. |
| **LLM · Large Language Model** | An optional model that edits text after recognition. This path sends text to the model. |
| **Mock** | A simulated response for integration tests. It does not measure sign recognition. |
