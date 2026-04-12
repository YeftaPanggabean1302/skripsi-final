<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Domain\IAM\Models\Role;

$roles = Role::whereIn('name', ['Koordinator TJSL', 'Kepala Fungsi TJSL', 'Administrator'])->get();
foreach($roles as $r) {
    echo "ID: $r->id, Name: $r->name\n";
}
