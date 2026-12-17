# Logistics Operations App

A portfolio project demonstrating a small logistics workflow in **React Native + TypeScript**.

This is an independent demo built from scratch with fictional data. It is not affiliated with, copied from, or connected to any employer, client, or production application.

## Features
- Shipment dashboard with summary metrics
- Search by tracking number, recipient, origin, or destination
- Combine text search with delivery-status filters
- Shipment detail view with a tracking-event timeline
- Reusable shipment card component
- Typed shipment domain model and local mock data
- Empty search state and accessibility state announcements

## Tech stack
- React Native 0.83.1
- React 19.2
- TypeScript
- React hooks (useState, useMemo)
- Node.js built-in test runner with tsx for selector tests
- GitHub Actions for type-checking and unit tests
- Local typed fixture data; no backend or carrier integration

## Project structure
```text
.
├── .github/workflows/quality.yml
├── App.tsx
├── src
│   ├── components/ShipmentCard.tsx
│   ├── data/shipments.ts
│   ├── types/shipment.ts
│   └── utils/shipmentSelectors.ts
└── tests/shipmentSelectors.test.js
```

## Quality checks
Install dependencies, then run:

```bash
npm install
npm run typecheck
npm test
```

GitHub Actions runs the same type-check and unit-test commands for pushes to the main/feature branches and pull requests targeting main.

## Run on Android or iOS
This repository currently contains the application source and package manifest, not a complete native React Native shell. The Android and iOS native projects must be generated with the official React Native Community CLI for the matching React Native version. Then copy `App.tsx` and `src/` into that shell, align the dependencies, and run the platform command.

The native `android/` and `ios/` folders are intentionally not committed in this source-first starter. A native build has not yet been verified.

## Data and privacy
Every recipient, tracking reference, route, timestamp, and event is fictional. The app uses local in-memory data only. It does not call a real logistics API, collect personal information, process payments, or contain employer/client source code.

## Roadmap
- Generate and verify Android/iOS native project shells
- Add a mock API layer and loading/error states
- Add offline persistence with a local database
- Add form validation and shipment creation flow
- Add component-level UI tests and screenshots

## Validation
GitHub Actions runs the TypeScript check and selector unit tests; both passed on the current branch in the latest completed run. A native Android/iOS build has not yet been verified. Do not treat this repository as a production-ready logistics system.

## License
No reuse license is granted yet. Add a license only after deciding how you want others to reuse this portfolio project.
