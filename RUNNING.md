## Saloon_App — Setup and Run Guide (Windows/XAMPP)

This project is a Laravel 12 (PHP 8.2) API with a React (Vite) frontend.

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL (e.g., via XAMPP)

Optional but helpful: Git Bash or WSL if PowerShell has issues with long commands.

---

### 1) Install dependencies
```bash
# From project root
composer install
npm install
```

---

### 2) Environment (.env)
If `.env` does not exist, create it and paste the following sample, then adjust DB credentials:
```env
APP_NAME=Saloon_App
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

LOG_CHANNEL=stack
LOG_LEVEL=debug

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=saloon_app
DB_USERNAME=root
DB_PASSWORD=

CACHE_DRIVER=file
FILESYSTEM_DISK=public
QUEUE_CONNECTION=database
SESSION_DRIVER=file
SESSION_LIFETIME=120

MAIL_MAILER=smtp
MAIL_HOST=127.0.0.1
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="${APP_NAME}"

VITE_APP_NAME=${APP_NAME}
VITE_APP_URL=${APP_URL}
```
Then generate the app key:
```bash
php artisan key:generate
```

---

### 3) Create database
- Start MySQL in XAMPP.
- Create a database (default name from sample: `saloon_app`).
- Update `.env` DB settings if needed.

Optional: You can import a dump from `database/dumps/` using phpMyAdmin.

---

### 4) Migrate (and seed)
```bash
php artisan migrate
# Optional seeders (categories, sample data)
php artisan db:seed
```

If you need to reset during development:
```bash
php artisan migrate:fresh --seed
```

---

### 5) Storage symlink
```bash
php artisan storage:link
```
This enables serving uploaded files via `/storage/...` URLs.

---

### 6) Run the app (two terminals)
Terminal A — Laravel API:
```bash
php artisan serve --host=127.0.0.1 --port=8000
```

Terminal B — Vite dev server:
```bash
npm run dev
```

Open:
- API base: `http://127.0.0.1:8000`
- SPA (admin): `http://127.0.0.1:8000/admin`
- Vite dev server: `http://127.0.0.1:5173` (used to serve assets during development)

Note: Routes are defined to serve the SPA on `/admin` and nested admin paths.

---

### 7) Useful scripts
```bash
npm run dev       # Vite dev server
npm run build     # Production build

# Optional combined dev via Composer (requires npx):
composer run dev  # runs php artisan serve + queue + logs + vite concurrently
```

---

### API quick reference
Base path: `/api`
- Services: `GET/POST/PUT/DELETE /api/services`
- Salons: `GET/POST/PUT/DELETE /api/salons`
- Barbers: `GET/POST/PUT/DELETE /api/barbers`
- Offers: `GET/POST/PUT/DELETE /api/offers`
- Gallery: `GET/POST/PUT/DELETE /api/gallery`
  - Extras: `/api/gallery/active`, `/api/gallery/category/{category}`, `/api/gallery/reorder`, `/api/gallery/{id}/toggle-status`
- Categories: `GET/POST/PUT/DELETE /api/categories`
- POS: `GET/POST /api/pos/*`, Customers: `GET/POST /api/customers`
- Appointments: `GET/POST /api/appointments`

See `routes/api.php` for the full list.

---

### Troubleshooting
- Port in use (8000 or 5173):
  - Change with `php artisan serve --port=8001` or set `--port` for Vite: `npm run dev -- --port 5174`.
- Storage files not showing:
  - Run `php artisan storage:link` and verify records store paths under `storage/...` correctly.
- 500/DB errors:
  - Check `.env` DB credentials and that the DB exists, then run migrations.
- Windows path issues or long commands:
  - Try Git Bash or WSL.

---

### Production build
```bash
npm run build
```
Deploy the `public` directory with built assets and ensure your server points to `public/index.php`. Configure environment and DB on the server, then run migrations and `php artisan storage:link`.






