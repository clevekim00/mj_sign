#!/usr/bin/env python3
"""Check multilingual document sets, navigation, local links and JSON examples."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
EDITIONS = DOCS / "i18n"
LANGUAGES = ("ko", "en", "ja", "zh", "fr", "de", "es")
FENCE = re.compile(r"^```([^\n]*)\n(.*?)^```[ \t]*$", re.M | re.S)
LINK = re.compile(r"\]\(([^)\n]+)\)")


def check() -> list[str]:
    errors = []
    demo = json.loads((EDITIONS / "mock_profiles.json").read_text(encoding="utf-8"))
    profiles = {
        (row["locale"], row["sign_language"], row["model_profile"])
        for row in demo["fixtures"]
    }
    if {locale.split("-")[0] for locale, _, _ in profiles} != set(LANGUAGES):
        errors.append("Mock profiles do not cover the handbook languages")
    topics = {p.name for p in EDITIONS.glob("*/*.md") if p.name != "FILE_INDEX.md"}
    if not {"README.md", "SIGN_INPUT_GUIDE.md", "LANGUAGE_MODEL_GUIDE.md", "SOCIAL_POSTS.md"} <= topics:
        errors.append("Missing a required handbook topic")
    sources = {p for p in DOCS.glob("*/*.md") if p.name != "FILE_INDEX.md"}
    sources.update(p for p in DOCS.glob("*.md") if p.name != "FILE_INDEX.md")
    sources.add(ROOT / "README.md")
    shared_posts = (DOCS / "SOCIAL_POSTS.md").read_text(encoding="utf-8")
    for lang in LANGUAGES:
        front = ROOT / f"README_{lang}.md"
        for page in [front, *(EDITIONS / lang / name for name in sorted(topics))]:
            label = page.relative_to(ROOT)
            if not page.is_file():
                errors.append(f"{label}: missing edition")
                continue
            body = page.read_text(encoding="utf-8")
            if not body.startswith("# ") or body.count("```") % 2:
                errors.append(f"{label}: missing title or unclosed code block")
            required = set()
            for other in LANGUAGES:
                if other != lang:
                    required.add(f"README_{other}.md" if page == front else f"../{other}/{page.name}")
            if page == front:
                required.add(f"docs/i18n/{lang}/README.md")
            elif page.name == "README.md":
                required.update(topics - {"README.md"})
            else:
                required.add("README.md")
            if page.name == "LANGUAGE_MODEL_GUIDE.md":
                for locale, sign, model in profiles:
                    if f"| {locale} | {sign} | {model} |" not in body:
                        errors.append(f"{label}: missing {locale} / {sign} / {model}")
            if page.name == "SOCIAL_POSTS.md":
                for channel in ("Facebook", "X", "Threads"):
                    if f"## {channel}\n\n```text\n" not in body:
                        errors.append(f"{label}: missing {channel}")
                sample_url = f"https://github.com/clevekim00/mj_sign/blob/main/docs/i18n/{lang}/SAMPLES.md"
                for kind, post in FENCE.findall(body):
                    if kind.strip() == "text" and (sample_url not in post or post not in shared_posts):
                        errors.append(f"{label}: check sample URL and shared copy for {post[:35]}")
            if page.name == "SAMPLES.md":
                for path in ("127.0.0.1:8765/", "localhost:5173/input.html", "localhost:5173/"):
                    if f"(http://{path}?lang={lang})" not in body:
                        errors.append(f"{label}: missing localized launch link for {path}")
            for kind, snippet in FENCE.findall(body):
                if kind.strip() == "json":
                    try:
                        json.loads(snippet)
                    except ValueError as exc:
                        errors.append(f"{label}: {exc}")
            targets = set(LINK.findall(FENCE.sub("", body)))
            for missing in sorted(required - targets):
                errors.append(f"{label}: missing link {missing}")
            for href in targets:
                if href.endswith(".md") and href.startswith("../../../"):
                    sources.add((page.parent / href).resolve())
            sources.add(page)

    for page in sorted(sources):
        if not page.is_file():
            errors.append(f"Missing source {page}")
            continue
        body = FENCE.sub("", page.read_text(encoding="utf-8"))
        targets = set(LINK.findall(body))
        if page.parent.parent != EDITIONS and not page.name.startswith("README_"):
            for lang in LANGUAGES:
                if not any((f"/{lang}/" in href or href == f"README_{lang}.md") for href in targets):
                    errors.append(f"{page.relative_to(ROOT)}: missing {lang} navigation")
        for href in sorted(targets):
            url = urlsplit(href)
            if not url.scheme and url.path and not (page.parent / unquote(url.path)).exists():
                errors.append(f"{page.relative_to(ROOT)}: broken link {href}")
    return errors


if __name__ == "__main__":
    problems = check()
    if problems:
        sys.exit("\n".join(problems))
    print(f"OK: {len(LANGUAGES)} languages, model profiles, navigation, local links and JSON examples")
