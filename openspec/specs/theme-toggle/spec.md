# theme-toggle Specification

## Purpose
TBD - created by archiving change add-hero-section. Update Purpose after archive.
## Requirements
### Requirement: Theme toggle switches between light and dark mode

The system SHALL provide a theme toggle button that switches between light and dark color schemes.

#### Scenario: Toggle to dark mode
- **WHEN** user clicks the theme toggle button in light mode
- **THEN** theme switches to dark mode
- **AND** all UI elements update to dark color scheme
- **AND** preference is saved to localStorage

#### Scenario: Toggle to light mode
- **WHEN** user clicks the theme toggle button in dark mode
- **THEN** theme switches to light mode
- **AND** all UI elements update to light color scheme
- **AND** preference is saved to localStorage

### Requirement: Theme preference persists across sessions

The system SHALL remember the user's theme preference across browser sessions.

#### Scenario: Return visit with saved preference
- **WHEN** user visits the website again after previously setting a theme
- **THEN** the previously selected theme is applied
- **AND** no flash of incorrect theme (FOUC) occurs

#### Scenario: First visit with system preference
- **WHEN** user visits the website for the first time
- **AND** no theme preference is saved in localStorage
- **AND** system has dark mode enabled (`prefers-color-scheme: dark`)
- **THEN** dark theme is applied by default

#### Scenario: First visit without system preference
- **WHEN** user visits the website for the first time
- **AND** no theme preference is saved in localStorage
- **AND** system preference cannot be detected
- **THEN** light theme is applied as default

### Requirement: Theme toggle is accessible

The theme toggle button SHALL be fully accessible.

#### Scenario: Keyboard operation
- **WHEN** user focuses the theme toggle button
- **AND** presses Enter or Space
- **THEN** theme toggles between light and dark mode

#### Scenario: Screen reader announcement
- **WHEN** theme is toggled
- **THEN** screen reader announces the new theme state
- **AND** button has appropriate aria-label (e.g., "切换到暗色模式" / "切换到亮色模式")

#### Scenario: Focus indicator
- **WHEN** theme toggle button receives focus
- **THEN** visible focus indicator is displayed
- **AND** focus indicator has sufficient contrast ratio

### Requirement: Theme toggle indicates current state

The theme toggle button SHALL visually indicate the current theme state.

#### Scenario: Light mode indicator
- **WHEN** theme is set to light mode
- **THEN** toggle button displays an icon representing dark mode (e.g., moon icon)
- **AND** visual hint suggests clicking will switch to dark mode

#### Scenario: Dark mode indicator
- **WHEN** theme is set to dark mode
- **THEN** toggle button displays an icon representing light mode (e.g., sun icon)
- **AND** visual hint suggests clicking will switch to light mode

