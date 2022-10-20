<?php

namespace Database\Seeders;

use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Transaction\Models\Pks;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestDraftPksSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Pks::withoutEvents(function () {
            $count = Proposal::with('beneficiary.beneficiaryDocument')
                ->has('beneficiary.beneficiaryDocument')
                ->where('phase', ProposalStatus::DONE)
                ->count();

            Pks::factory($count)
                ->hasAttachmentSheets([
                    'upload_file' => 'pks/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                ])
                ->create()
                ->each(function ($pks) {
                    // check proposal has beneficiary document
                    $proposal = Proposal::with('beneficiary.beneficiaryDocument')
                        ->has('beneficiary.beneficiaryDocument')
                        ->where('phase', ProposalStatus::DONE)
                        ->inRandomOrder()->first();

                    if ($proposal) {
                        $pks->update(['proposal_id' => $proposal->id]);
                        $pks->beneficiaryDocuments()->sync($proposal->beneficiary->beneficiaryDocument()->pluck('id'));
                    }
                });

        });
    }
}
