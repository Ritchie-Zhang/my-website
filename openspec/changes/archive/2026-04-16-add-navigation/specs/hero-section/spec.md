## MODIFIED Requirements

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
