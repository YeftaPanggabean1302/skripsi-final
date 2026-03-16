<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\Spm_Pum;
use Illuminate\Support\Facades\Auth;

// Mocking permission check logic
function checkDropdown($user_id, $has_permission) {
    $usedProposalIds = Spm_Pum::pluck('proposal_id')->toArray();
    
    $query = Proposal::with(['fpkk', 'assessment'])
        ->whereHas('fpkk', function ($query) {
            $query->where('status_id', 4);
        })
        ->whereNotIn('id', $usedProposalIds);
        
    if (!$has_permission) {
        $query->whereHas('assessment', function ($query) use ($user_id) {
            $query->where('users_pic_id', $user_id);
        });
    }

    $results = $query->get()->map(fn($p) => $p->no_proposal);
    return $results;
}

echo "Testing user 2 (PIC of PROP-0001) WITHOUT permission:\n";
print_r(checkDropdown(2, false)->toArray());

echo "\nTesting user 3 (NOT PIC) WITHOUT permission:\n";
print_r(checkDropdown(3, false)->toArray());

echo "\nTesting user 3 (NOT PIC) WITH permission:\n";
print_r(checkDropdown(3, true)->toArray());
