# hero-section Specification

## Purpose
TBD - created by archiving change add-hero-section. Update Purpose after archive.
## Requirements
### Requirement: Hero Section displays personal information

Hero Section SHALL display the user's name, profession, and a one-line introduction, centered both horizontally and vertically within the viewport.

#### Scenario: Default display
- **WHEN** user visits the website
- **THEN** Hero Section is displayed at full viewport height
- **AND** name is displayed prominently
- **AND** profession is displayed below the name
- **AND** one-line introduction is displayed below the profession
- **AND** content is not obscured by fixed navigation bar

#### Scenario: Long name handling
- **WHEN** name exceeds 30 characters
- **THEN** name text wraps to a second line
- **AND** maximum width is constrained to prevent overflow

#### Scenario: Fixed navigation offset
- **WHEN** page has a fixed navigation bar at the top
- **THEN** Hero Section adds top padding equal to navigation bar height
- **AND** content remains fully visible without being obscured

### Requirement: CTA button navigates to projects section

Hero Section SHALL contain a CTA button labeled "查看我的项目" that scrolls to the projects section when clicked.

#### Scenario: Click CTA button
- **WHEN** user clicks the CTA button
- **THEN** page smoothly scrolls to the projects section
- **AND** URL hash updates to `#projects`

#### Scenario: Projects section not yet implemented
- **WHEN** projects section exists as a placeholder
- **THEN** CTA button still functions and scrolls to the placeholder section

### Requirement: Background displays gradient with particle overlay

Hero Section background SHALL consist of a CSS gradient base layer with a Canvas particle effect overlay.

#### Scenario: Light mode background
- **WHEN** theme is set to light mode
- **THEN** gradient uses light color palette (light blue → light purple → light cyan)
- **AND** particles are rendered with semi-transparent light colors

#### Scenario: Dark mode background
- **WHEN** theme is set to dark mode
- **THEN** gradient uses dark color palette (deep blue → deep purple → deep cyan)
- **AND** particles are rendered with semi-transparent white/light colors

#### Scenario: Reduced motion preference
- **WHEN** user has `prefers-reduced-motion: reduce` enabled
- **THEN** particle animation is disabled
- **AND** static gradient background is displayed

### Requirement: Hero Section is fully accessible

Hero Section SHALL meet WCAG 2.1 AA accessibility standards.

#### Scenario: Keyboard navigation
- **WHEN** user navigates using keyboard
- **THEN** CTA button is focusable with visible focus indicator
- **AND** theme toggle button is focusable with visible focus indicator

#### Scenario: Color contrast
- **WHEN** content is displayed over gradient background
- **THEN** text contrast ratio meets WCAG AA standard (minimum 4.5:1 for normal text)

#### Scenario: Screen reader compatibility
- **WHEN** screen reader processes Hero Section
- **THEN** name, profession, and introduction are read in logical order
- **AND** CTA button has accessible label

