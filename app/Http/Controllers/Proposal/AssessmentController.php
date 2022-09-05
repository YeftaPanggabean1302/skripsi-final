<?php

namespace App\Http\Controllers\Proposal;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AssessmentController extends Controller
{
    public function __construct()
    {
    }

    public function process(int $proposal_id): Response
    {
        return Inertia::render('Proposals/Assessments/Process');
    }

    public function processSubmited(Request $request)
    {
        //
    }

    public function edit(int $proposal_id, int $id): Response
    {
        return Inertia::render('Proposals/Assessments/Edit');
    }

    public function update(Request $request, int $proposal_id, int $id)
    {
        //
    }

    public function show(int $proposal_id, int $id): Response
    {
        return Inertia::render('Proposals/Assessments/Show');
    }

    public function approval(Request $request, int $proposal_id, int $id)
    {
        //
    }

    public function revision(Request $request, int $proposal_id, int $id)
    {
        //
    }

    public function finalUpload(Request $request, int $proposal_id, int $id)
    {
        //
    }
}
