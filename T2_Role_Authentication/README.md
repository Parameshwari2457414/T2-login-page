# T2 — Role-based Authentication

**Domain:** Full Stack Web Development (26T-M2-FSWD)

## Run
1. Install Node.js 22 or later. No npm packages are required.
2. Open this folder in VS Code.
3. Run `node server.js` in the terminal.
4. Open `http://localhost:4102`.
5. Stop with `Ctrl+C`.

## Validation
Run `npm test` (or `node --check server.js` and `node --check public/app.js`).

Role-based login for intern and administrator accounts. Configure the credentials in PowerShell before starting the server: `$env:INTERN_EMAIL="intern@yourdomain.com"; $env:INTERN_PASSWORD="choose-a-password"; $env:ADMIN_EMAIL="admin@yourdomain.com"; $env:ADMIN_PASSWORD="choose-a-password"`. Then run `node server.js` in the same terminal.

This is a learning implementation. Before public production deployment, add HTTPS, secure persistent database, robust authentication, authorization review, backups, logging, and security testing.
