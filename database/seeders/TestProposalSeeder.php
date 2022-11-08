<?php

namespace Database\Seeders;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Survey;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestProposalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Proposal::withoutEvents(function () {
            Proposal::factory(50)->create()->each(function ($proposal) {
                if ($proposal->phase === ProposalPhaseType::ASSESSMENT) {
                    $proposal->update(['phase' => $proposal->is_rejected ? $proposal->phase : ProposalPhaseType::DONE]);
                    Assessment::factory()
                        ->hasAttachments([
                            'upload_file' => 'assessments/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                        ])
                        ->create([
                            'proposal_id' => $proposal->id,
                            'status' => $proposal->is_rejected ? ApprovalState::REJECTED : ProposalStatus::DONE,
                        ]);

                    if ($proposal->type === ProposalType::TJSL) {
                        Fsa::factory()
                            ->hasAttachments([
                                'upload_file' => 'fsas/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                            ])
                            ->create([
                                'proposal_id' => $proposal->id,
                                'status' => $proposal->is_rejected ? ApprovalState::REJECTED : ProposalStatus::DONE,
                            ]);
                    }

                    if ($proposal->need_a_survey) {
                        Survey::factory()
                            ->hasAttachments([
                                'upload_file' => 'surveys/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                            ])
                            ->create([
                                'proposal_id' => $proposal->id,
                                'status' => $proposal->is_rejected ? ApprovalState::REJECTED : ProposalStatus::DONE,
                            ]);
                    }
                } else if ($proposal->phase === ProposalPhaseType::SURVEY) {
                    $proposal->update(['phase' => $proposal->is_rejected ? $proposal->phase : ProposalPhaseType::ASSESSMENT]);
                    Survey::factory()
                        ->hasAttachments([
                            'upload_file' => 'surveys/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                        ])
                        ->create([
                            'proposal_id' => $proposal->id,
                            'status' => $proposal->is_rejected ? ApprovalState::REJECTED : ProposalStatus::DONE,
                        ]);

                    if ($proposal->type === ProposalType::TJSL) {
                        Fsa::factory()
                            ->hasAttachments([
                                'upload_file' => 'fsas/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                            ])
                            ->create([
                                'proposal_id' => $proposal->id,
                                'status' => $proposal->is_rejected ? ApprovalState::REJECTED : ProposalStatus::DONE,
                            ]);
                    }
                } else if ($proposal->phase === ProposalPhaseType::FSA) {
                    $proposal->update([
                        'phase' => $proposal->is_rejected ? $proposal->phase : (!$proposal->need_a_survey
                            ? ProposalPhaseType::ASSESSMENT
                            : ProposalPhaseType::SURVEY)
                    ]);

                    Fsa::factory()
                        ->hasAttachments([
                            'upload_file' => 'fsas/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                        ])
                        ->create([
                            'proposal_id' => $proposal->id,
                            'status' => $proposal->is_rejected ? ApprovalState::REJECTED : ProposalStatus::DONE,
                        ]);
                }
            });
        });
    }
}
