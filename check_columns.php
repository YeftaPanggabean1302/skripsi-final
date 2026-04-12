<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

$tables = ['proposal_tjsl', 'fpkk_tjsl', 'spm_pum_tjsl', 'bast_tjsl'];

foreach ($tables as $table) {
    echo "Table: $table\n";
    $columns = Schema::getColumnListing($table);
    print_r($columns);
    echo "\n";
}
