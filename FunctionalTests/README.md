# FunctionalTests

End-to-end tests (TypeScript + Playwright) covering the web app's user flows against the real stack.

## Prerequisites

Before running `npm test`, make sure the following are running:

1. The local DynamoDB Local emulator, with the test login seeded — run
   `../scripts/setup_local.sh` (idempotent; also starts the emulator container).
2. The Api, on the URL `FrontEnd/.env` points at, e.g. `dotnet run --project ../Api --urls https://localhost:7010`.

The FrontEnd dev server itself is started automatically by Playwright (`playwright.config.ts`'s `webServer`) — you don't need to start it manually.

## Running

```
npm install
npx playwright install chromium
npm test
```
