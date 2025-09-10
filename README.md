# Healthcare Admin Panel - Laravel 10 (Demo Skeleton)

This is a demo skeleton project for a **Healthcare Admin Panel** using **Laravel 10**.
It includes a simple custom login, AdminLTE-based layout, CRUD scaffolding for Patients, Doctors and Appointments,
and seeders with dummy data (10 patients, 5 doctors, 15 appointments).

> This repo is a ready-to-use skeleton. You still need to run Composer and set up a database locally.

## Setup (on your machine)
1. Install PHP >= 8.1 and Composer.
2. Extract the zip and `cd` into the folder.
3. Run `composer install`.
4. Copy `.env.example` to `.env` and update DB credentials.
5. Run `php artisan key:generate`.
6. Run `php artisan migrate --seed` to create tables and seed dummy data.
7. Run `php artisan serve` and open `http://127.0.0.1:8000`.

## Demo Admin Credentials
- Email: `admin@example.com`
- Password: `password`

## Notes
- This is a demo skeleton (no third-party packages pre-installed). The AdminLTE layout uses CDN links in the blade layout.
- If you want full Laravel scaffolding pre-installed, run `composer create-project laravel/laravel:^10 your-app` and merge these files.
