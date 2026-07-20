# Cart Kenya (Vape Store) - Implementation Checklist

## Step 0: Planning & stack setup
- [x] Confirm tech stack (Svelte + Vite) and finalize requirements
- [x] Create Svelte project scaffold

## Step 1: Roles & access model (core requirement)
- [x] Define initial role structure:
  - [x] Admin role
  - [x] Employee role
  - [x] Customer role
- [x] Add a simple access helper for role-based actions
- [x] Add a basic employee access list UI

## Step 2: Authentication & authorization
- [x] Create a lightweight role switcher for demo access
- [x] Show role-based permission results in the UI
- [x] Add persistent user/session-based auth flow next

## Step 3: Admin/employee/customer views
- [x] Admin: view role and access controls
- [x] Employee: restricted action visibility
- [x] Customer: catalog-style browsing view

## Step 4: Testing & sanity checks
- [x] Build the Svelte app successfully
- [x] Run a local production build smoke test

## Step 5: Deployment prep (optional)
- [x] Document environment variables
- [x] Add production-ready settings notes

