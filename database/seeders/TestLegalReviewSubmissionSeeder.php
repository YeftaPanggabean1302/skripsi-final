<?php

namespace Database\Seeders;

use App\Domain\IAM\Enums\RoleList;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Domain\Transaction\Models\Pks;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestLegalReviewSubmissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        LegalReviewSubmission::withoutEvents(function () {
            LegalReviewSubmission::factory(10)
                ->hasAttachmentSheets([
                    'upload_file' => 'legal-review-submissions/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                ])
                ->hasAttachmentFinals([
                    'upload_file' => 'legal-review-submissions/' . Str::random(5) . '_final' . '_' . time() . '.docx',
                ])
                ->create()
                ->each(function ($legalReviewSubmission) {
                    $pks = Pks::where('status', DraftPksStatusEnum::LEGAL_REVIEW_REQUEST)->inRandomOrder()->limit(rand(1, 3))->get()->pluck('id');
                    $role = Role::where('name', RoleList::DH_PIC)->firstOrFail();

                    $legalReviewSubmission->update(['count' => count($pks)]);
                    foreach ($pks as $pk) {
                        $legalReviewSubmission->legalReviewSubmissionPksUser()->attach($pk, [
                            'user_id' => User::where('role_id', $role->id)->inRandomOrder()->firstOrFail()->id,
                        ]);
                    }
                });
        });
    }
}
