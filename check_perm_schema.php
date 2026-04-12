<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;

$table = 'permissions';
echo "Table: $table\n";
$columns = Schema::getColumnListing($table);
print_r($columns);

$indexes = DB::select("SELECT name FROM sys.indexes WHERE object_id = OBJECT_ID('$table')");
print_r($indexes);
