# DevTinder

A React frontend for discovering developers, managing connection requests, and
building a public profile.

## Project structure

```text
src/
  app/                 App routes and Redux store
  components/
    layout/            Navigation, application shell, and footer
    shared/            Reusable cards, page states, spinner, and theme toggle
  features/
    auth/               Sign-in, sign-up, route guards, and user state
    connections/        Connections page and state
    discovery/          Feed page, feed actions, and state
    profile/            Profile editor and live preview
    requests/           Incoming requests and review actions
  hooks/                Reusable data-loading hooks
  lib/                  API client, constants, and shared helpers
  main.jsx
```

`@/` imports resolve to `src/`. Feature-specific UI and Redux state live
together; layout and generic UI are shared.

## Development

```sh
npm install
npm run dev
npm run lint
npm run build
```

The API base URL and endpoint paths are configured in
[`src/lib/constants.js`](src/lib/constants.js). The frontend expects the
backend to provide the corresponding auth, profile, feed, request, and
connection endpoints.
