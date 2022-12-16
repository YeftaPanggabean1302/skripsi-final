<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     * @throws \Throwable
     */
    public function run()
    {
        DB::transaction(function () {
            $filename = __DIR__ . '/../dummies/roles.csv';
            $headers = ['name'];
            $data = csvToArray($headers, $filename, ',');
            $collections = collect($data)->map(function ($data) {
                return [
                    'name' => trim($data['name']),
                    'key' => Str::slug(trim($data['name'])),
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            });

            foreach ($collections->chunk(50) as $items) {
                $items->each(function ($item) {
                    Role::updateOrCreate([
                        'name' => $item['name'],
                        'key' => $item['key'],
                    ], $item);
                });
            }

            $superadmin = [
                'name' => 'Super Admin',
                'key' => 'super-admin',
                'created_at' => now(),
                'updated_at' => now(),
            ];
            Role::updateOrCreate([
                'name' => 'Super Admin',
                'key' => 'super-admin',
            ], $superadmin);
        });

    }
}
