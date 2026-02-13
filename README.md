# High Volume Users Dashboard

React application optimized for rendering and interacting with large datasets (10,000+ users).

## Features
- Virtualized users table (react-window)
- Debounced search
- Sorting (name, email, age)
- Age filtering
- Editable user modal
- Optimistic update with rollback on failure
- Loading, empty and error UI states
- Performance optimized rendering (memoization)

## Tech Stack
- React + TypeScript
- Zustand (state management)
- react-window (virtualization)
- Faker (mock data generation)

## Run locally

```bash
npm install
npm run dev
