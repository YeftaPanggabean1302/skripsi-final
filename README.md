## Tech Stack

-   PHP >= 8.2
-   SQL-Server 2019
-   Laravel 8
-   InertiaJS
-   Ant Design (Template Engine)
-   NodeJS >= 18 or Yarn
-   React + Typescript

## Project Structure

-   React -> File yang berhubungan dengan front end dapat diedit pada folder `/resources/js`
-   Laravel -> Untuk dokumentasinya bisa langsung cek https://laravel.com/docs/8.x

## Onboarding
-  Contoh CRUD dapat dilihat pada file `/app/Http/Controllers/IAM/UserController.php`

## Install

-   Git clone repository
-   Copy file `.env.example` kemudian ubah ke `.env`
-   Isi value-value yang ada di file `.env`
-   `$ yarn install` untuk install dependency di Frontend
-   `$ composer install`
-   `$ php artisan key:generate`
-   `$ php artisan config:cache`
-   `$ php artisan optimize`
-   `$ php artisan storage:link`
-   `$ php artisan migrate`

## Start BE

-   `$ php artisan ser`

## Start FE

-   `$ yarn install` or `$ npm install`
-   `$ npx run watch`

## Seeder (Dummy data)

- Development: `$ php artisan db:seed`
- Master: `$ php artisan db:seed --class=MasterSeeder`
- Test: `$ php artisan db:seed --class=TestSeeder`

## Actived IDE-Helper (for backend)

-   `$ composer run ide-helpers`

## How To Run (for development)

-   Run Laravel `$ php artisan serve`
-   Run Frontend `$ npx mix watch` or `$ yarn watch`

## How to Run with Docker (for development)

- Copy `.env.example` file to `.env`
- Sesuaikan value-value yg ada di dalamnya, untuk bagian database bisa menggunakan yg di example saja
- Sebelum menjalankan aplikasi, jalankan dan persiapkan databasenya terlebih dahulu dengan perintah
```bash
docker-compose up -d mssql
```

- Buat databasenya dulu dengan perintah
```bash
docker-compose exec mssql /opt/mssql-tools/bin/sqlcmd -USA -Smssql -Q "CREATE DATABASE smi_tjsl_fullstack"
```

- Untuk password, gunakan value `DB_PASSWORD` dari file `.env`

- Install dependensi untuk masing-masing `php` dan `nodejs` dengan perintah berikut

  - `docker-compose run --rm webapp composer install`
  - `docker-compose run --rm webapp yarn`

- Selanjutnya jalankan web servernya

```bash
docker-compose up -d webapp
```

- Generate app key

```bash
docker-compose exec webapp php artisan key:generate
```

- Jalankan command artisan untuk link storage, migrate database, dan command lain jika dibutuhkan

  - `docker-compose exec webapp php artisan storage:link`
  - `docker-compose exec webapp php artisan migrate`
  - Jalankan seeder jika diperlukan `docker-compose exec webapp php artisan db:seed --class=TestSeeder`

- Untuk dev frontendnya, gunakan perintah berikut

```bash
docker-compose exec webapp yarn run watch
```

- Selesai, untuk mengakses app gunakan link `http://localhost:8000`

### Run Command in Docker

Jika perlu menjalankan perintah-perintah di dalam docker seperti menambah dependensi baik untuk nodejs atau php, atau mungkin hendak menjalankan command-command lain gunakan perintah berikut

```bash
docker-compose exec webapp [your-command]
```

Contoh:
```bash
docker-compose exec webapp php artisan migrate:status
```

### Stop Resource

Untuk menghentikan semua resource yang dijalankan gunakan perintah

```bash
docker-compose down
```

Perintah ini tidak akan menghapus database, dikarenakan data-data yang berada di database sudah menggunakan volume. Selama volume tidak dihapus maka data dari database akan aman. **Harap hati-hati jika hendak membersihkan volume agar tidak kehilangan data di database**
