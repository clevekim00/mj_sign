# Core idea

[한국어](../ko/CORE_IDEA.md) · **English** · [日本語](../ja/CORE_IDEA.md) · [简体中文](../zh/CORE_IDEA.md) · [Français](../fr/CORE_IDEA.md) · [Deutsch](../de/CORE_IDEA.md) · [Español](../es/CORE_IDEA.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

[Architecture](PROJECT_ARCHITECTURE.md) · [Samples](SAMPLES.md) · [Glossary](GLOSSARY.md)

SignBridge serves sign recognition models through an API. Web and mobile apps submit sign videos or landmarks and receive suggested text for the user to review.

[Serving sign recognition models](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

**As voice commands become more common, Deaf people and other signers should have an equal chance to get things done in their own language.**

If you can set a timer with a few spoken words but have to navigate several menus when you sign, the same feature takes more effort to use. I started SignBridge to help close that gap.

## What if the app reads five minutes as ten?

The goal is to let you sign a timer request, see the duration on screen, then correct the number or cancel before the timer starts. You should also be able to see when the timer goes off.

## What you can try today

The web sample compares hand movements with Korean Sign Language words you record yourself. Pick a suggestion, edit your message and choose whether to have it read aloud. Device commands and continuous sign language interpreting are outside the scope of this sample.

## [Accessibility testing](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

Test the same task with Deaf people and other signers. Check whether they can finish independently without speaking or listening, how many steps a correction takes and whether they notice the result.
