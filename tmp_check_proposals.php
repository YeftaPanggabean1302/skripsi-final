<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\FPKK;

$proposals = Proposal::with(['fpkk', 'assessment'])
    ->whereHas('fpkk')
    ->orderBy('created_at', 'desc')
    ->limit(10)
    ->get()
    ->map(function($p) {
        return [
            'id' => $p->id,
            'no_proposal' => $p->no_proposal,
            'fpkk_status_id' => $p->fpkk->status_id ?? 'N/A',
            'assessment_pic_id' => $p->assessment->users_pic_id ?? 'N/A',
            'created_at' => $p->created_at->toDateTimeString(),
        ];
    });

echo json_encode($proposals, JSON_PRETTY_PRINT);
