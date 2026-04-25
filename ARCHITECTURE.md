# VJ Hub Architecture

## Current direction

The app now boots from `src/main.js` and is split into smaller team-owned modules.

## Suggested ownership

- `src/app/bootstrap.js`: startup sequence and app boot.
- `src/app/events.js`: event wiring and UI workflow orchestration.
- `src/state/store.js`: shared in-memory state object.
- `src/state/session-state.js`: session and bug getters/mutations.
- `src/state/user-state.js`: user and Jira connection state.
- `src/services/jira-auth.js`: login and connection testing against Jira.
- `src/services/jira-read.js`: future Jira-backed read flow.
- `src/services/jira-write.js`: future Jira-backed write flow.
- `src/ui/dom.js`: DOM access and modal helpers.
- `src/ui/helpers.js`: reusable display helpers and markup builders.
- `src/ui/render-shell.js`: shell/sidebar/topbar rendering.
- `src/ui/render-table.js`: table and stats rendering.
- `src/ui/render-detail.js`: detail panel rendering.
- `src/ui/render-modals.js`: modal-specific rendering helpers.
- `src/config.js`: static constants and shared config.

## Current backend boundary

- Login is real and uses Jira `/rest/api/2/myself`.
- Session loading is currently empty by design.
- Bug creation is currently local-only and creates `LOCAL-*` draft IDs.
- Jira read/write has been isolated into `src/services/jira-read.js` and `src/services/jira-write.js` for the team to implement later.

## Recommended next team split

- One owner for Jira auth and connection UX.
- One owner for Jira read/write services and Jira field mapping.
- One owner for UI workflow and rendering modules.
- Coordinate carefully on `src/state/*` because those files affect all features.
