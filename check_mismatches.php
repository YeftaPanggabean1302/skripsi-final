<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Domain\IAM\Models\Permission;
use Illuminate\Support\Str;

function csvToArray($headers, $filename, $delimiter = ',') {
    if (!file_exists($filename) || !is_readable($filename)) return [];
    $data = [];
    if (($handle = fopen($filename, 'r')) !== FALSE) {
        while (($row = fgetcsv($handle, 1000, $delimiter)) !== FALSE) {
            $data[] = array_combine($headers, $row);
        }
        fclose($handle);
    }
    return $data;
}

$filename = 'database/dummies/permissions.csv';
$headers = ['module', 'name'];
$data = csvToArray($headers, $filename, ',');

foreach ($data as $i => $row) {
    if (count($row) < 2) continue;
    $name = trim($row['name']);
    $key = Str::slug($name);
    
    $existingByKey = Permission::where('key', $key)->first();
    if ($existingByKey && $existingByKey->name !== $name) {
        echo "Key Mismatch: Key '$key' exists in DB with name '{$existingByKey->name}', but CSV has name '$name'\n";
    }
    
    $existingByName = Permission::where('name', $name)->first();
    if ($existingByName && $existingByName->key !== $key) {
        echo "Name Mismatch: Name '$name' exists in DB with key '{$existingByName->key}', but CSV has key '$key'\n";
    }
}
