## Tech Stack

-   PHP >= 8.1
-   SQL-Server 2019
-   Laravel 8
-   InertiaJS
-   Ant Design (Template Engine)
-   NodeJS >= 14 or Yarn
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
