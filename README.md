# WhiteLabel Platform

A multi-brand dashboard prototype built with Nuxt 4, Pinia, Nuxt Layers, and a mock JSON API.

This project demonstrates how a single frontend application can serve multiple brands while keeping a shared authentication flow, shared layout, and reusable core features. Each user is mapped to a brand configuration, and the application applies the correct theme and dashboard experience at runtime.

## Problem Statement

Organizations that serve multiple clients or business brands often face the same product challenge:

- the core application is the same
- the look and feel changes by customer or tenant
- some dashboard experiences are shared
- some screens or components are brand-specific
- maintaining separate codebases quickly becomes expensive and hard to scale

The goal of this project is to solve that problem by showing how one Nuxt application can support multiple branded experiences without duplicating the entire frontend.

## Solution Approach

This application uses a white-label architecture with three main ideas:

1. Shared core application
   The login flow, layout, navigation, state management, and common dashboard structure are reused for every brand.

2. Runtime customization
   Brand configuration such as logo, tagline, font, and theme colors is stored in the mock database and fetched dynamically based on the logged-in user.

3. Layer-based dashboard variation
   Brand-specific dashboard components are provided through Nuxt Layers, while the rest of the application stays shared.

This keeps the system easier to maintain, easier to extend, and much cleaner than building a separate frontend for every client.

## What The Project Demonstrates

- multi-tenant style frontend architecture
- dynamic branding based on authenticated user context
- shared and brand-specific UI in the same codebase
- runtime theme application with CSS variables
- dashboard resolution through a composable instead of page-level conditionals
- mock API driven development using `json-server`

## How It Works

### 1. User Login

The user signs in on the login page. The application queries the mock API for a matching user record and stores the authenticated user in Pinia.

### 2. Brand Resolution

Each user record includes a `customization` key such as `hbl`, `ubl`, or `pso`. After login, the app fetches the matching brand configuration from the database.

### 3. Theme Application

The fetched brand configuration is applied to CSS custom properties on the document root. Shared components like the navbar and dashboard automatically reflect the active brand.

### 4. Dashboard Selection

The app resolves the correct dashboard component using a dedicated composable. If a brand-specific dashboard exists, it is shown. Otherwise, the shared default dashboard is rendered.

## Architecture Overview

```text
Login Page
  ->
Mock API user lookup
  ->
Pinia auth store
  ->
Customization key from user
  ->
Brand configuration fetched from db.json
  ->
Theme variables applied at runtime
  ->
Dashboard component resolved
  ->
Brand-specific or default dashboard rendered
```

## Project Structure

```text
whitelabel/
|-- app/
|   |-- components/
|   |-- composables/
|   |-- layouts/
|   |-- middleware/
|   |-- pages/
|   |-- stores/
|   `-- utils/
|-- layers/
|   |-- hbl/
|   |-- ubl/
|   `-- pso/
|-- public/brands/
|-- server/db.json
|-- nuxt.config.ts
|-- package.json
`-- README.md
```

## Key Files

- `app/composables/useAuth.ts`
  Handles login, logout, and authentication state flow.

- `app/stores/auth.ts`
  Stores the authenticated user and auth status.

- `app/composables/useCustomization.ts`
  Fetches the active brand configuration and applies theme variables.

- `app/utils/customization-config.ts`
  Defines customization types, default brand config, and brand fetch helper.

- `app/composables/useDashboardResolver.ts`
  Resolves which dashboard component should be rendered for the active brand.

- `server/db.json`
  Acts as the mock backend source for users and brand customizations.

## Current Brands

The project currently includes support for:

- `hbl`
- `ubl`
- `pso`
- default shared experience for users without customization

## Demo Accounts

| Brand | Email | Password | Customization |
|---|---|---|---|
| HBL | `hbl@user.com` | `1234` | `hbl` |
| UBL | `ubl@user.com` | `1234` | `ubl` |
| PSO | `pso@user.com` | `1234` | `pso` |
| Default | `default@user.com` | `1234` | `null` |

## Why This Approach Works

This solution addresses the original white-label problem by separating responsibilities clearly:

- branding lives in data
- shared application behavior lives in shared code
- brand-specific screens live in layers
- theme application is dynamic instead of hardcoded per page

That means new brands can be introduced with less duplication and less risk of inconsistent behavior.

## Benefits

- one codebase for multiple branded experiences
- centralized theme handling
- cleaner dashboard rendering logic
- easy to prototype and test new brands
- lower maintenance overhead than separate apps
- scalable structure for future tenant onboarding

## Run Locally

Install dependencies:

```bash
npm install
```

Start the mock API:

```bash
npm run server:mock
```

Start the Nuxt development server:

```bash
npm run dev
```

Default local URLs:

- App: `http://localhost:3000`
- Mock API: `http://127.0.0.1:3001`

## Mock Data Model

The mock backend uses `server/db.json` with two main collections:

- `users`
  Stores login identity and the active customization key for that user.

- `customizations`
  Stores brand-level UI configuration such as logo, tagline, font, and theme colors.

## How To Add a New Brand

1. Create a new layer under `layers/<brand>/`
2. Add the brand dashboard component
3. Register the layer in `nuxt.config.ts`
4. Add the brand record to `server/db.json` under `customizations`
5. Add the dashboard mapping in `app/composables/useDashboardResolver.ts`
6. Add a user linked to that brand using the `customization` key

## Limitations

- authentication is mocked and not production-ready
- passwords are stored in mock data for demo purposes only
- authorization and tenant isolation are not enforced by a real backend
- `json-server` is used for development convenience, not for production use

## Future Improvement Directions

- persist authenticated sessions across refresh
- add automated tests for auth and customization flows
- validate mock data structure before runtime
- add API-backed authentication and tenant-aware backend rules
- extend dashboard variations for more brands

## Tech Stack

- Nuxt 4
- Vue 3
- Pinia
- Nuxt Layers
- TypeScript
- CSS Variables
- json-server

## Summary

WhiteLabel Platform is a practical prototype of a multi-brand frontend system. It solves the common problem of supporting multiple branded experiences in one application by combining shared architecture, runtime customization, and brand-specific layers. The result is a cleaner, more scalable foundation for white-label product development.
