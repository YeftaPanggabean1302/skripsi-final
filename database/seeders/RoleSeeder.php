<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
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
                DB::table('roles')->updateOrInsert($item);
            });
        }

        $superadmin = [
            'name' => 'Super Admin',
            'key' => 'super-admin',
            'created_at' => now(),
            'updated_at' => now(),
        ];
        DB::table('roles')->updateOrInsert($superadmin);
    }
}
