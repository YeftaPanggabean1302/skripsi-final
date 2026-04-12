<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;

$tables = Schema::getAllTables();
foreach($tables as $t) {
    if (strpos($t->name, 'role') !== false && strpos($t->name, 'permission') !== false) {
        echo "Table: $t->name\n";
    }
}
