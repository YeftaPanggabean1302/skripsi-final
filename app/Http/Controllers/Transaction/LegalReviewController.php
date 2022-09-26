<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Transaction\Applications\LegalReviewCrudApplication;
use App\Domain\Transaction\Applications\LegalReviewIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Transaction\LegalReview\FormCreateRequest;
use App\Http\Requests\Transaction\LegalReview\FormUpdateRequest;

class LegalReviewController extends Controller
{
    public function __construct(
        private readonly LegalReviewIndexApplication $legalReviewIndexApplication,
        private readonly LegalReviewCrudApplication $legalReviewCrudApplication,
    )
    {
    }

    public function index(DataTableRequest $request)
    {
        //
    }

    public function create()
    {
        //
    }

    public function show(int $id)
    {
        //
    }

    public function edit(int $id)
    {
        //
    }

    public function store(FormCreateRequest $request)
    {
        //
    }

    public function update(FormUpdateRequest $request)
    {
        //
    }

    public function approval()
    {
        //
    }
}
