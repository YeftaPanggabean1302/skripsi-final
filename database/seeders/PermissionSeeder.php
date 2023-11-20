<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Permission;
use App\Domain\IAM\Models\RolePermission;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $filename = __DIR__ . '/../dummies/permissions.csv';
        $headers = ['module', 'name'];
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
                Permission::updateOrCreate([
                    'name' => $item['name'],
                    'key' => $item['key'],
                ], $item);
            });
        }

        DB::transaction(function () use($collections) {
            // Get Permission not exist in csv
            $permissions = Permission::whereNotIn('key', $collections->pluck('key'))->get();
            $rolePermissions = RolePermission::whereIn('permission_id', $permissions->pluck('id'))->get();
    
            // Delete permission and role permission
            $rolePermissions->each(function ($rolePermission) {
                $rolePermission->delete();
            });
            $permissions->each(function ($permission) {
                $permission->delete();
            });
        });
    }
}
