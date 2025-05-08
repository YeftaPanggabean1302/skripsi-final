<?php

namespace App\Domain\TJSL\Traits;

use App\Domain\TJSL\MasterData\Models\Proposal as ProposalModel;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

trait Proposal
{
    /**
     * Generate a unique proposal code in the format:
     * PROP-XXXX/TJSL/SMI/MMYY
     * XXXX is auto-incremented and resets every year.
     */
    public function generateProposalCode()
    {
        $now = Carbon::now();
        $year = $now->year;
        $mmyy = $now->format('my');

        // Get the latest proposal code for the current year
        $latest = ProposalModel::whereYear('created_at', $year)
            ->orderByDesc('id')
            ->value('nomor_proposal');

        $nextNumber = 1;

        if ($latest) {
            // Extract XXXX part from latest code
            if (preg_match('/PROP-(\d{4})\/TJSL\/SMI\/\d{4}/', $latest, $matches)) {
                $nextNumber = intval($matches[1]) + 1;
            }
        }

        $numberPadded = str_pad($nextNumber, 4, '0', STR_PAD_LEFT);
        $code = "PROP-{$numberPadded}/TJSL/SMI/{$mmyy}";

        return $code;
    }
}
