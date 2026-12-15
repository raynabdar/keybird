# Keybird — A limitless, desktop-inspired AI keyboard

<p align="center">
  <img src="./Keybird%20Logo%20on%20Warm%20Gradient.png" alt="Keybird Logo" width="100%" />
</p>

<p align="center">
  <strong>A better way to type on mobile.</strong>
  <br />
  An open-source Android keyboard built for speed, productivity, and freedom.
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#vision">Vision</a> ·
  <a href="#technology">Technology</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="#contributing">Contributing</a>
</p>

---

## About

**Keybird** is an open-source mobile keyboard project designed to make typing more powerful, flexible, and productive.

Inspired by desktop productivity workflows, Keybird aims to bring advanced text editing, multilingual communication, voice input, and intelligent clipboard management to mobile devices.

The goal is simple: make mobile typing feel less restrictive.

Android is the primary development platform, with native iOS support planned for the future.

## Features

Keybird is being developed with the following capabilities in mind:

- **Fast Typing** — Responsive input and a lightweight keyboard experience.
- **Multilingual Typing** — Support for multiple languages, transliteration, and language conversion.
- **Speech-to-Text** — Voice typing with multilingual recognition capabilities.
- **Clipboard Manager** — Clipboard history, saved snippets, and quick text reuse.
- **Text Recovery** — Undo, redo, and recovery of accidentally deleted text where supported.
- **Desktop-Style Shortcuts** — Familiar editing commands such as Ctrl+Z, Ctrl+Y, copy, paste, and cursor navigation.
- **Customisation** — Personalised layouts, themes, keyboard height, and interaction settings.
- **Privacy First** — A local-first approach with minimal collection of personal data.

*Features are subject to development and platform limitations.*

## Vision

Keybird aims to bridge the gap between mobile typing and desktop-level productivity.

We want to build a keyboard that gives users greater control over how they type, edit, communicate, and manage text.

Our long-term vision includes:

- A powerful Android keyboard.
- Native iOS keyboard support.
- An extensible multilingual typing engine.
- Advanced text editing and recovery tools.
- A privacy-focused ecosystem for mobile productivity.

## Technology

Keybird prioritises native performance and reliability.

| Component | Technology |
|---|---|
| Android keyboard engine | Kotlin |
| Android platform | Android SDK |
| Keyboard interface | Custom Android Views |
| Companion settings app | Jetpack Compose |
| Asynchronous processing | Kotlin Coroutines & Flow |
| Local database | Room / SQLite |
| Preferences | DataStore |
| Build system | Gradle Kotlin DSL |
| Future iOS engine | Swift |
| Shared business logic | Kotlin Multiplatform (where appropriate) |

The keyboard engine is designed to remain native rather than relying on a cross-platform runtime.

## Development Roadmap

Keybird is being developed incrementally.

- [ ] Native Android keyboard foundation
- [ ] Basic keyboard layouts and text input
- [ ] Language switching
- [ ] Keyboard performance optimisation
- [ ] Clipboard history and saved snippets
- [ ] Text recovery and editing shortcuts
- [ ] Multilingual text conversion
- [ ] Speech-to-text
- [ ] Themes and personalisation
- [ ] Advanced productivity features
- [ ] Native iOS keyboard
- [ ] Cross-platform shared logic

This roadmap may evolve as the project develops.

## Privacy

Privacy is a fundamental design principle.

Keybird aims to:

- Keep typing functionality local wherever possible.
- Avoid collecting users' typed content.
- Avoid unnecessary network requests.
- Handle clipboard data responsibly.
- Never log passwords or sensitive input.
- Give users control over stored data.

## Contributing

Keybird is an open-source project, and contributions are welcome.

You can contribute through:

- Bug reports.
- Feature suggestions.
- Code contributions.
- Performance improvements.
- Language support.
- Documentation.
- Testing on different Android devices.

Before submitting significant changes, please discuss the proposed implementation through a GitHub issue.

## Project Status

Keybird is currently under active development.

Some features are planned and may not yet be available. Follow the repository for development updates and future releases.

## License

The project licence will be specified in the repository's `LICENSE` file.

---

<p align="center">
  <strong>Keybird</strong>
  <br />
  <sub>Type without limits.</sub>
</p>


## Support Keybird

Keybird is built to make mobile typing more powerful, accessible, and open.

Your support helps us dedicate more time to development, improve performance, expand language support, and keep Keybird open source.

<p align="center">
  <strong>Help us build the future of mobile typing.</strong>
  <br />
  Every contribution makes a difference.
</p>

<p align="center">
  <a href="https://github.com/sponsors/YOUR_USERNAME">
    <img src="https://img.shields.io/badge/Sponsor-Keybird-DB61A2?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="Sponsor Keybird" />
  </a>
  <a href="https://ko-fi.com/YOUR_USERNAME">
    <img src="https://img.shields.io/badge/Support%20on-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Support on Ko-fi" />
  </a>
</p>

<p align="center">
  <sub>Thank you for supporting open-source development.</sub>
</p>
