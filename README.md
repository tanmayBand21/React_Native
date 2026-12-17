# Logistics Operations App

A portfolio project demonstrating a small logistics workflow in **React Native + TypeScript**.

This is an independent demo built from scratch with fictional data. It is not affiliated with, copied from, or connected to any employer, client, or production application.

## Features
- Shipment dashboard with summary metrics
- Search by tracking number, recipient, origin, or destination
- Filter shipments by delivery status
- Shipment detail view with a tracking-event timeline
- Reusable shipment card component
- Typed shipment domain model and local mock data
- Empty search state and basic accessibility labels

## Tech stack
- React Native 0.83.1
- React 19.2
- TypeScript
- React hooks (useState, useMemo)
- Local typed fixture data; no backend or carrier integration

## Project structure
```text
.
├── App.tsx
└── src
    ├── components
    │   └── ShipmentCard.tsx
    ├── data
    │   └── shipments.ts
    └── types
        └── shipment.ts
```

## Run locally
This repository contains the application source and package manifest. To run it, create a fresh React Native 0.83.1 native shell using the official Community CLI, then copy App.tsx and src/ into that shell. Install dependencies from the shell's generated package manifest, keeping React and React Native versions aligned with this project.

1. Follow the official React Native environment setup for your operating system.
2. Create a new TypeScript React Native app with the Community CLI.
3. Copy this repository's App.tsx and src/ into the generated app.
4. Start Metro and run on an Android emulator/device or iOS simulator.

The native android/ and ios/ folders are intentionally not committed in this source-first starter.

## Data and privacy
Every recipient, tracking reference, route, timestamp, and event is fictional. The app uses local in-memory data only. It does not call a real logistics API, collect personal information, process payments, or contain employer/client source code.

## Roadmap
- Add unit tests for search, status filtering, and shipment-state calculations
- Add a mock API layer and loading/error states
- Add offline persistence with a local database
- Add form validation and shipment creation flow
- Add CI checks for TypeScript and tests

## Validation
The source has been scaffolded, but a native Android/iOS build and automated test suite have not yet been run. Do not treat this repository as a production-ready logistics system.

## License
No reuse license is granted yet. Add a license only after deciding how you want others to reuse this portfolio project.
