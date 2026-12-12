# Software Architecture

## 1. Overview

LifeOS is a client-side progressive web application
designed to operate without a backend server.

The architecture prioritizes simplicity, privacy,
maintainability and offline availability.

## 2. Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- IndexedDB
- Service Workers
- Web App Manifest
- Git and GitHub
- GitHub Pages

## 3. Architectural Principles

- Separation of concerns.
- Modularity.
- Low coupling.
- High cohesion.
- Incremental development.
- Privacy by design.

## 4. Application Components

| Component            | Responsibility              |
| -------------------- | --------------------------- |
| index.html           | User interface structure    |
| styles.css           | Visual presentation         |
| app.js               | Application coordination    |
| goals.js             | Daily goal generation       |
| metrics.js           | Derived metric calculations |
| database.js          | Local data persistence      |
| backup.js            | Data export and restoration |
| reports.js           | Progress report generation  |
| sw.js                | Offline resource management |
| manifest.webmanifest | PWA configuration           |

## 5. Data Architecture

IndexedDB will contain two initial object stores:

- settings
- dailyRecords

Daily records must preserve their original goals
independently of current configuration templates.

Derived metrics are calculated from stored data
rather than unnecessarily duplicated.

## 6. Privacy

Personal records remain on the user's device.

No personal data will be transmitted to a backend
server or included in the public repository.

Data can be exported explicitly by the user.

## 7. Deployment

The application will be deployed as a static
website through GitHub Pages using HTTPS.

## 8. Known Limitations

- No automatic synchronization between devices.
- Browser storage may be cleared or removed.
- Regular backups are necessary.
- No direct access to iPhone Screen Time data.
- No backend or cloud services in v0.1.0.
