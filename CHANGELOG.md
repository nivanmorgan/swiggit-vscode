# Change Log

All notable changes to the "Swiggit" extension will be documented in this file.

## [1.0.0] - 2026-01-17

### Added
- Initial release of Swiggit VS Code extension
- Per-project Git identity management
- Multi-organization support
- Status bar integration showing current identity
- Command palette integration for all Swiggit operations
- Quick Commit & Push workflow
- Configuration file editor
- Support for .swiggit.json configuration
- Integrated terminal output channel
- Confirmation prompts for destructive operations

### Commands
- `Swiggit: Initialize Config` - Create .swiggit.json
- `Swiggit: Show Identity` - Display current Git identity
- `Swiggit: Edit Config` - Open configuration file
- `Swiggit: Git Status` - Check repository status
- `Swiggit: Stage All Changes` - Add all files
- `Swiggit: Commit` - Commit with message
- `Swiggit: Push` - Push to remote
- `Swiggit: Pull` - Pull from remote
- `Swiggit: Create GitHub Repository` - Create new repo
- `Swiggit: Quick Commit & Push` - All-in-one workflow

### Features
- Automatic status bar updates when config changes
- File system watcher for .swiggit.json
- Configuration validation
- Output channel for command results
- Settings for auto-show identity and push confirmation
