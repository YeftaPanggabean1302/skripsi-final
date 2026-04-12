<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

$proposal = \App\Domain\TJSL\MasterData\Models\Proposal::find(4);
if ($proposal) {
    echo "Proposal ID: " . $proposal->id . "\n";
    echo "users_pic_id: " . $proposal->users_pic_id . "\n";
    echo "financial_pic_id: " . $proposal->financial_pic_id . "\n";
    
    $assessment = $proposal->assessment;
    if ($assessment) {
        echo "Assessment Status: " . ($assessment->status ? $assessment->status->status : 'N/A') . "\n";
    } else {
        echo "No Assessment found.\n";
    }
} else {
    echo "Proposal not found.\n";
}

// Dry run the query from BAST IndexController
$curUser = \App\Domain\IAM\Models\User::find(210);
$permissions = $curUser->role->permissions->pluck('key')->toArray();

$proposals = \App\Domain\TJSL\MasterData\Models\Proposal::with('lembagaPenerimaBantuan', 'assessment')
    ->whereHas('assessment', function ($query) {
        $query->whereHas('status', function ($q) {
            $q->where('status', '!=', 'draft');
        });
    });

if (!in_array('tjsl-bast-change-pic', $permissions)) {
    $proposals->where(function ($query) use ($curUser) {
        $query->where('users_pic_id', $curUser->id)
            ->orWhere('financial_pic_id', $curUser->id);
    });
}

$proposals = $proposals->whereHas('spmPum', function ($q) {
        $q->whereHas('status', function ($qs) {
            $qs->where('status', 'Selesai');
        });
    })
    ->whereDoesntHave('bast')
    ->get();

echo "Count from query: " . $proposals->count() . "\n";
foreach($proposals as $p) {
    echo "Found Proposal ID: " . $p->id . "\n";
}
