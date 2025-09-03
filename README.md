# StaffClock

Role-based frontend built with React 19, Vite 7.1, Bootstrap 5.3, and react-bootstrap (Offcanvas).

- Separate logins: `/staff` , `/admin`, `/security`, `/ceo`.
- Managers are staff with a **Manager Portal** accessible from the navbar (right end). While in manager pages, a **Staff Portal** button appears in the navbar.
- Staff land on `/clock`. Clock page shows only **Clock In** or **Clock Out**.
- Sidebar fixed on desktop; Offcanvas from right on mobile.
- Logout pinned at bottom of sidebar. Active link highlighted.
- Sticky page headers sit **directly under navbar**.

## Quickstart
```bash
npm install
npm run dev
```

## Demo Accounts
- staff@example.com / password123
- manager@example.com / password123
- admin@example.com / password123
- security@example.com / password123
- ceo@example.com / password123

## Screenshots
See [docs/screenshots/README.md](docs/screenshots/README.md).
