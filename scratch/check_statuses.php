<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$statuses = DB::table('status_tjsl')->get();
foreach ($statuses as $status) {
    echo "ID: {$status->id}, Status: {$status->status}\n";
}
