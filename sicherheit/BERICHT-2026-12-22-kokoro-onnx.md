# Prüfung kokoro-onnx (22.12.2026)
- Paket `kokoro-onnx` 0.6.1 von PyPI für die Rätsel-Stimme `am_fenrir`, dazu Modell- und Stimmdatei aus dem GitHub-Release des Projekts.
- SkillSpector 2.13.7, `--no-llm`: Ergebnis siehe unten.
- Ergebnis: 20/100, LOW, SAFE. Zwei MEDIUM-Hinweise (unbegrenzte Ressourcen/Ausgabe, bei einer Sprach-Bibliothek erwartbar) und ein LOW (`getattr`), keine HIGH/CRITICAL-Funde.
- Urteil: **APPROVE**. Läuft nur lokal, mit `python3 -I`. Die Datendateien wurden nicht zusätzlich per Prüfsumme abgeglichen.
