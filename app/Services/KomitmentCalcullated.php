<?php

namespace App\Services;

use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;

class KomitmentCalcullated {

    public function calculateKomitment($memo_penyaluran_ke = null, $year = null) {

        if($memo_penyaluran_ke === null || $year === null) return;

        // Get all assessment on current year
        $assessments = AssessmentTJSL::where('memo_penyaluran_ke', $memo_penyaluran_ke)
            ->whereYear('created_at', $year)
            ->get();

    }

}
