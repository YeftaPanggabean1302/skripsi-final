<?php

namespace Database\Seeders;

use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Models\LegalReview;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestLegalReviewSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        LegalReview::withoutEvents(function () {
            LegalReview::factory(10)
                ->hasAttachmentSheets([
                    'upload_file' => 'legal-reviews/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                ])
                ->hasAttachmentFinals([
                    'upload_file' => 'legal-reviews/' . Str::random(5) . '_final' . '_' . time() . '.docx',
                ])
                ->create()->each(function ($legalReview) {
                    $legalReview->pks()->update(['status' => LegalReviewStatus::PROCESS_UPDATE_PKS]);
                });
        });
    }
}
