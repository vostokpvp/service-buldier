# Service Builder Landing Page

Single-page React landing page with:

- interactive multi-step service builder
- automatic volume discounts
- editable local JSON catalog
- admin panel for service and tier changes
- local lead payload storage
- animated light/dark theme toggle

## Run locally

```bash
npm install
npm run dev
```

## Main data source

Default content and pricing live in:

- `src/data/service-builder-db.json`

This file acts as the local database/config source for:

- hero and section content
- service groups
- categories
- pricing tiers
- optional add-ons

## Local storage keys

The app stores runtime data in the browser:

- `service-builder.services` for admin-edited catalog data
- `service-builder.leads` for submitted requests
- `service-builder.theme` for the selected theme mode

Resetting the admin panel restores the catalog from `src/data/service-builder-db.json`.

## Lead payload

Submitting the bottom form stores:

- customer name
- phone
- messenger
- preferred contact method
- selected services and category snapshots
- old total
- final total
- savings
- timestamp and lead id

The current form uses local storage so it can be connected later to:

- Node or PHP backend
- Firebase
- Google Sheets
- CRM webhook

## Visual assets

Local illustration assets are stored in:

- `public/media/package-stack.svg`
- `public/media/creator-studio.svg`
- `public/media/performance-board.svg`

## Tests

```bash
npm run test
```

## Build

```bash
npm run build
```
