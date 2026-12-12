# Software Requirements Specification

## 1. Project Overview

LifeOS is a privacy-first progressive web application designed
to automate personal goal management, habit tracking, and
daily progress reporting.

## 2. Product Objectives

- Automate daily goal generation.
- Simplify activity and habit tracking.
- Preserve historical records.
- Calculate progress metrics automatically.
- Provide portable data backups and progress reports.
- Minimize daily user interaction.

## 3. Release Scope

Target version: v0.1.0

The initial release focuses on providing a functional,
offline-capable personal tracking application.

## 4. Functional Requirements

| ID     | Requirement                                       |
| ------ | ------------------------------------------------- |
| FR-001 | Detect the current local date automatically.      |
| FR-002 | Allow users to select a day type.                 |
| FR-003 | Generate daily goals from configurable templates. |
| FR-004 | Record activity duration and completion status.   |
| FR-005 | Record sleep, wake-up and digital usage habits.   |
| FR-006 | Calculate derived metrics automatically.          |
| FR-007 | Store user data locally using IndexedDB.          |
| FR-008 | Save changes automatically.                       |
| FR-009 | Allow users to view and edit historical records.  |
| FR-010 | Allow users to configure personal goals.          |
| FR-011 | Export and restore data using JSON files.         |
| FR-012 | Generate structured progress reports.             |

## 5. Non-Functional Requirements

| ID      | Requirement                                                                   |
| ------- | ----------------------------------------------------------------------------- |
| NFR-001 | Personal records must remain on the user's device unless explicitly exported. |
| NFR-002 | The application must work offline after initial setup.                        |
| NFR-003 | The interface must adapt to mobile devices.                                   |
| NFR-004 | Routine daily registration should take approximately two minutes or less.     |
| NFR-005 | Historical records must preserve their original goals.                        |
| NFR-006 | The codebase must follow a modular and maintainable structure.                |
| NFR-007 | The application must support installation on the iPhone home screen.          |
| NFR-008 | The application must not require paid services.                               |

## 6. Business Rules

- Missing values must not be interpreted as zero.
- Non-applicable goals must not penalize daily progress.
- Historical goals must remain independent of current templates.
- Personal goals and habit limits must be configurable.
- Derived metrics must be calculated from recorded data.
- Private notes must be excluded from shared reports by default.
- Personal records must never be committed to the public repository.

## 7. Out of Scope

The following features are excluded from v0.1.0:

- Backend services.
- User authentication.
- Cloud synchronization.
- Artificial intelligence integration.
- Advanced statistical charts.
- Push notifications.
- Automatic access to iPhone Screen Time data.
- Advanced calendar management.

## 8. Acceptance Criteria

The initial release will be accepted when:

- All required MVP functionalities are implemented.
- Data persists after closing and reopening the application.
- Historical goals remain consistent.
- JSON backup and restoration work correctly.
- The application works offline on the target iPhone.
- Routine daily registration takes approximately two minutes.
- No private information is included in the public repository.
