<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Applications\ProposalCrudApplication;

class ProposalLogService
{

    public function __construct(
        private readonly ProposalCrudApplication  $proposalCrudApplication,
    ) {
    }

    /**
     * Get selected proposal logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getProposalLogs(int $id): array
    {
        $activities = [];
        $proposal = $this->proposalCrudApplication->find($id);

        $proposalActivity = $proposal->activities()
            ->select('id', 'description', 'causer_id', 'causer_type', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();

        foreach ($proposalActivity as $item) {
            $properties = $item->properties->toArray();
            $phase = null;
            if (array_key_exists('phase', $properties['attributes'])) {
                $phase = $properties['attributes']['phase'];
                $phase !== ProposalPhaseType::FSA ? $phase = ucwords(strtolower($phase)) : $phase;
            }

            $user = $item->causer_type::find($item->causer_id);

            if ($phase && strtoupper($phase) !== ProposalPhaseType::DONE) {
                $currentPhaseData = $proposal->$phase()->first();
                if ($currentPhaseData) {
                    $currentPhaseDataActivities = $currentPhaseData->activities()
                        ->select('description', 'causer_id', 'causer_type', 'created_at', 'properties')
                        ->latest()
                        ->take(10)
                        ->get();

                    foreach ($currentPhaseDataActivities as $activity) {
                        $currentPhaseDataProperties = $activity->properties->toArray();
                        if (array_key_exists('status', $currentPhaseDataProperties['attributes']) && $currentPhaseDataProperties['attributes']['status'] !== ProposalStatus::DONE) {

                            if ($currentPhaseDataProperties['attributes']['status'] == ProposalStatus::REJECTED) {
                                $activities[] = insertLogArray(
                                    $phase . " Proposal ditolak",
                                    $item->created_at,
                                    $user
                                );
                                continue;
                            } elseif ($currentPhaseDataProperties['attributes']['status'] == ProposalStatus::FEEDBACK) {
                                $activities[] = insertLogArray(
                                    $phase . " proposal perlu ada revisi",
                                    $item->created_at,
                                    $user
                                );
                            } elseif ($currentPhaseDataProperties['attributes']['status'] == ProposalStatus::UPLOAD_FINAL) {
                                $activities[] = insertLogArray(
                                    $phase . " disetujui",
                                    $item->created_at,
                                    $user
                                );
                            } else {
                                $activities[] = insertLogArray(
                                    $phase . " masuk tahap " . $currentPhaseDataProperties['attributes']['status'],
                                    $item->created_at,
                                    $user
                                );
                            }
                        }
                    }
                }
            }

            if ($phase != null) {
                if (strtolower($phase) == strtolower(ProposalPhaseType::DONE)) {
                    $activities[] = insertLogArray(
                        'Proposal ' . $phase,
                        $item->created_at,
                        $user
                    );
                    continue;
                }

                $activities[] = insertLogArray(
                    'Proposal masuk tahap ' . $phase,
                    $item->created_at,
                    $user
                );
            }

            if (!str_contains($item->description, 'Perbaharui')) {
                $activities[] = insertLogArray(
                    $item->description,
                    $item->created_at,
                    $user
                );
            }
        }

        return collect($activities)->take(50)->toArray();
    }

    /**
     * Get selected Proposal attachment history
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getProposalAttachmentsHistory(int $id): array
    {
        $data = [];
        $proposal = $this->proposalCrudApplication->find($id);
        $fsa = $proposal->fsa()->first();
        $survey = $proposal->survey()->first();
        $assessment = $proposal->assessment()->first();

        $fsaAttachments = $fsa?->attachments()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        $surveyAttachments = $survey?->attachments()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        $assessmentAttachments = $assessment?->attachments()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        $mergedAttachments = collect($fsaAttachments)
            ->merge($surveyAttachments)
            ->merge($assessmentAttachments)
            ->sortByDesc('created_at');

        foreach ($mergedAttachments as $item) {

            $user = User::with('role')->where('id', $item->created_by)->first();

            $data[] = [
                'attachment' => attachmentResource($item->upload_file),
                'causer_name' => $user->name,
                'causer_role' => $user->role->name,
                'created_at' => $item->created_at->format('d F Y')
            ];
        }

        return collect($data)->take(10)->toArray();
    }
}
