<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Domain\IAM\Models\Permission;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\RolePermission;
use Illuminate\Support\Facades\DB;

$newPerms = [
    ['key' => 'tjsl-bast-approve', 'name' => 'Tjsl BAST Approve'],
    ['key' => 'tjsl-fpkk-approve', 'name' => 'Tjsl FPKK Approve'],
    ['key' => 'tjsl-spmpum-approve', 'name' => 'Tjsl SPM/PUM Approve'],
];

$roleNames = [
    'Administrator',
    'Koordinator TJSL',
    'Kepala Fungsi TJSL',
    'Super Admin'
];

DB::beginTransaction();

try {
    $permIds = [];
    foreach ($newPerms as $pData) {
        $p = Permission::firstOrCreate(['key' => $pData['key']], ['name' => $pData['name']]);
        $permIds[] = $p->id;
        echo "Permission '{$pData['key']}' (ID: {$p->id}) ensured.\n";
    }

    $roles = Role::whereIn('name', $roleNames)->get();
    foreach ($roles as $role) {
        foreach ($permIds as $pId) {
            DB::table('role_permissions')->updateOrInsert(
                ['role_id' => $role->id, 'permission_id' => $pId]
            );
        }
        echo "Permissions assigned to Role '{$role->name}' (ID: {$role->id}).\n";
    }

    DB::commit();
    echo "SUCCESS: Permissions added and assigned.\n";
} catch (\Exception $e) {
    DB::rollBack();
    echo "ERROR: " . $e->getMessage() . "\n";
}
