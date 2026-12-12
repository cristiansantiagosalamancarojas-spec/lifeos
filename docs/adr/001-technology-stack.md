# ADR-0001: Technology Stack Selection

## Status

Accepted

## Context

LifeOS requires a simple, mobile-friendly and offline-capable
application for personal goal management and habit tracking.

The initial release must minimize development complexity,
infrastructure costs and privacy risks.

## Decision

The application will use:

- HTML5
- CSS3
- Vanilla JavaScript
- IndexedDB
- Service Workers
- Web App Manifest
- GitHub Pages

No backend server or external database will be required
for the initial release.

## Alternatives Considered

- Native iOS application.
- Angular-based web application.
- Full-stack application with a backend.
- Cloud-based database services.

## Rationale

The selected technologies provide sufficient functionality
for the initial product requirements while reducing
development and maintenance complexity.

## Positive Consequences

- Minimal infrastructure costs.
- Local data storage.
- Offline availability.
- Simple deployment.
- Reduced external dependencies.
- Direct practice of web development fundamentals.

## Negative Consequences

- No automatic synchronization between devices.
- Browser-dependent storage limitations.
- Manual backups are necessary.
- Limited access to native device functionality.

## Future Considerations

The architecture may evolve if future requirements
justify additional technologies or infrastructure.
