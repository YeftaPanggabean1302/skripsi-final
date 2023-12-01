<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\Beneficiary;
use App\Domain\MasterData\Models\Location;
use App\Domain\MasterData\Models\Sector;
use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Survey;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestAllFlowSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $userCreated = [
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];

        // Create proposals
        $sector = Sector::where('year', date('Y'))->inRandomOrder()->first();
        $beneficiary = Beneficiary::inRandomOrder()->first();
        $location = Location::inRandomOrder()->first();
        $stakeholder = Stakeholder::inRandomOrder()->first();

        for ($i = 1; $i <= 50; $i++) {
            $proposal = Proposal::withoutEvents(function () use ($i, $userCreated, $sector, $beneficiary, $location, $stakeholder) {
                $proposedBudget = rand(40000000, 110000000);
                return Proposal::create([
                    'sector_id' => $sector->id,
                    'location_id' => $location->id,
                    'beneficiary_id' => $beneficiary->id,
                    'stakeholder_id' => $stakeholder->id,
                    'proposal_number' => 'Proposal Number ' . $i,
                    'title' => 'Proposal Title ' . $i,
                    'type' => ProposalType::TJSL,
                    'number_of_beneficiary' => rand(10, 20),
                    'proposed_budget' => $proposedBudget,
                    'approved_budget' => $proposedBudget + 10000000,
                    'description' => 'Proposal Description ' . $i,
                    'phase' => ProposalPhaseType::DONE,
                    'need_a_survey' => true,
                    ...$userCreated,
                ]);
            });

            Fsa::withoutEvents(function () use ($userCreated, $proposal) {
                $proposal->fsa()->create([
                    'condition' => ConditionType::getRandomValue(),
                    'status' => ProposalPhaseType::DONE,
                    ...$userCreated,
                ])->attachments()->create([
                    'upload_file' => 'fsa/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                    ...$userCreated,
                ]);
            });

            Survey::withoutEvents(function () use ($userCreated, $proposal) {
                $proposal->survey()->create([
                    'condition' => ConditionType::getRandomValue(),
                    'status' => ProposalPhaseType::DONE,
                    ...$userCreated,
                ])->attachments()->create([
                    'upload_file' => 'survey/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                    ...$userCreated,
                ]);
            });

            Assessment::withoutEvents(function () use ($userCreated, $proposal) {
                $proposal->assessment()->create([
                    'handover_type' => HandoverType::LUMPSUM,
                    'status' => ProposalPhaseType::DONE,
                    ...$userCreated,
                ])->attachments()->create([
                    'upload_file' => 'assessment/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                    ...$userCreated,
                ]);
            });

            // create distribution memo
            // $distributionMemo = DistributionMemo::withoutEvents(function () use ($i, $userCreated, $proposal) {
            //     $distributionMemo = DistributionMemo::create([
            //         'memo_number' => 'Memo Number ' . $i,
            //         'batch' => 'Batch ' . $i,
            //         'year' => date('Y'),
            //         'description' => 'Memo Description ' . $i,
            //         'status' => ProposalStatus::DONE,
            //         'total' => 1,
            //         'commitment' => $proposal->approved_budget,
            //         ...$userCreated,
            //     ]);

            //     $distributionMemo->proposalMemo()->create([
            //         'proposal_id' => $proposal->id,
            //         'budget_realization' => $proposal->approved_budget,
            //     ]);

            //     $distributionMemo->attachments()->create([
            //         'upload_file' => 'distribution_memo/' . Str::random(5) . '_final' . '_' . time() . '.docx',
            //         ...$userCreated,
            //     ]);

            //     $distributionMemo->update(['attachment_final_id' => $distributionMemo->attachments->first()->id]);
            //     $proposal->update(['is_assigned_to_memo' => true]);

            //     return $distributionMemo;
            // });

            // // create FPKK
            // $fpkk = Fpkk::withoutEvents(function () use ($i, $userCreated, $distributionMemo, $proposal) {
            //     $distributionMemo->proposalMemo()->update(['is_assigned_to_fpkk' => true]);
            //     $fpkk = Fpkk::create([
            //         'fpkk_number' => 'FPKK Number ' . $i,
            //         'fpkk_type' => $this->determineFpkkType($proposal->approved_budget),
            //         'allocated_budget' => $proposal->approved_budget,
            //         'implementation_start_date' => now(),
            //         'implementation_end_date' => now()->addDays(20),
            //         'activity_name' => 'Activity Name ' . $i,
            //         'activity_description' => 'Activity Description ' . $i,
            //         'status' => ProposalStatus::DONE,
            //         'headcount_status' => ProposalStatus::DONE,
            //         'proposal_id' => $proposal->id,
            //         'headcount_id' => 1,
            //         ...$userCreated
            //     ]);
            //     $fpkk->attachments()->create([
            //         'upload_file' => 'fpkk/' . Str::random(5) . '_final' . '_' . time() . '.docx',
            //         ...$userCreated,
            //     ]);

            //     return $fpkk;
            // });

            // // create BAST
            // Bast::withoutEvents(function () use ($i, $userCreated, $fpkk, $proposal) {
            //     if ($fpkk->allocated_budget <= FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
            //         updateProposalSelectability(
            //             ['is_proposal_selectable' => false],
            //             Fpkk::class,
            //             $proposal->id,
            //         );
            //     }

            //     $bast = Bast::create([
            //         'bast_number' => 'BAST Number ' . $i,
            //         'company_name' => $proposal->beneficiary->company_name,
            //         'status' => ProposalStatus::UPLOAD_FINAL,
            //         'proposal_id' => $proposal->id,
            //         'secondary_party' => $proposal->beneficiary->pic_name1,
            //         ...$userCreated,
            //     ]);
            //     $bast->attachments()->create([
            //         'upload_file' => 'bast/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
            //         ...$userCreated,
            //     ]);
            // });
        }
    }

    /**
     * Fungsi ini mencari fpkk tipe berapa
     *
     * @param float $budget
     * @return int
     */
    private function determineFpkkType(float $budget): int
    {
        $type = 0;
        if ($budget > FpkkBudgetThreshold::FIVE_HUNDRED_MILLION) {
            $type = 4;
        } elseif ($budget <= FpkkBudgetThreshold::FIVE_HUNDRED_MILLION && $budget > FpkkBudgetThreshold::TWO_HUNDRED_MILLION) {
            $type = 3;
        } elseif ($budget > FpkkBudgetThreshold::FIFTY_MILLION && $budget <= FpkkBudgetThreshold::TWO_HUNDRED_MILLION) {
            $type = 2;
        } else {
            $type = 1;
        }

        return $type;
    }
}
