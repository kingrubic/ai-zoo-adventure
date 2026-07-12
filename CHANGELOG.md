# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- GitHub issue templates (planned)
- CHANGELOG.md (this file)
- Pending bug fixes (see [Issues](https://github.com/mascarenhasneil/ai-zoo-adventure/issues))

### Known Issues
- 🐛 Penguin button missing from control panel (#1)
- 🐛 Misleading "0 / 5" counter in status panel (#2)
- 🐛 Predator conflict check is zoo-wide instead of per-habitat (#3)
- 🐛 Level up destroys all habitat cages (#4)
- 🐛 "Next Level" button re-enabled by addAnimal() (#5)
- 🐛 Missing CSS rules for `.avian-card` and `.aquatic-card` (#6)
- 🐛 Dead code: `Math.floor(currentLevel)` (#7)
- 🐛 Unknown animals bypass validation (#8)
- 📝 README documents Penguin but it's missing from the game UI (#9)

## [0.1.0] - 2026-07-12

### Added
- Initial release of AI Zoo Adventure
- 4 habitat zones: Domestic, Wild, Avian, Aquatic
- 6 animals: Pig 🐷, Horse 🐴, Lion 🦁, Monkey 🐒, Parrot 🦜, Goldfish 🐠
- Predator/prey conflict detection system
- Level progression system (3+ habitats to advance)
- Emoji-based graphics for instant load
- Zoo-themed rustic styling
- Responsive layout

### Documentation
- README.md with project story and architecture
- CONTRIBUTING.md with animal adding guide
- LICENSE (MIT)
- .github/copilot-instructions.md for AI agent context

[Unreleased]: https://github.com/mascarenhasneil/ai-zoo-adventure/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/mascarenhasneil/ai-zoo-adventure/releases/tag/v0.1.0
