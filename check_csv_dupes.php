<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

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
$slugs = [];
foreach ($data as $i => $row) {
    if (count($row) < 2) continue;
    $slug = Str::slug(trim($row['name']));
    if (isset($slugs[$slug])) {
        echo "Duplicate slug: '$slug' at line " . ($i + 1) . " (name: '{$row['name']}') and line " . ($slugs[$slug] + 1) . "\n";
    }
    $slugs[$slug] = $i;
}
