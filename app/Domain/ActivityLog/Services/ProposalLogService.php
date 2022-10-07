<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Applications\ProposalCrudApplication;

class ProposalLogService {
    
    public function __construct(
        private readonly ProposalCrudApplication  $proposalCrudApplication,
    )
    {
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
        $proposal = $this->proposalCrudApplication->find($id);

        $activities = [];
        $proposalActivity = $proposal->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()->get();
        $user = User::where('id', (int)$proposalActivity->first()->causer_id)->with('role')->first();
        
        foreach ($proposalActivity as $item) {
            $properties = $item->properties->toArray();
            $phase = null;
            if (array_key_exists('phase', $properties['attributes'])) {
                $phase = ucwords(strtolower($properties['attributes']['phase']));
            }

            if ($user->id != $item->causer_id) {
                $user = User::where('id', $item->causer_id)->with('role')->first();
            }

            if (array_key_exists('is_rejected', $properties['attributes'])) {
                if($properties['attributes']['is_rejected'] == 1) {
                    $activities[] = [
                        'description' => 'Proposal di tolak',
                        'causer_name' => $user->name,
                        'causer_role' => $user->role->name,
                        'created_at' => $item->created_at->format('d F Y'),
                    ];
                    continue;
                }
            }

            if ($phase) {
                if ($phase == ProposalPhaseType::DONE) {
                    $activities[] = [
                        'description' => 'Proposal ' . $phase,
                        'causer_name' => $user->name,
                        'causer_role' => $user->role->name,
                        'created_at' => $item->created_at->format('d F Y'),
                    ];
                    continue;
                }

                $activities[] = [
                    'description' => 'Proposal Masuk tahap ' . $phase,
                    'causer_name' => $user->name,
                    'causer_role' => $user->role->name,
                    'created_at' => $item->created_at->format('d F Y'),
                ];

                if (array_key_exists('old', $properties)) {
                    $activities[] = [
                        'description' => 'Proposal tahap ' . ucwords(strtolower($properties['old']['phase'])) . ' di approve',
                        'causer_name' => $user->name,
                        'causer_role' => $user->role->name,
                        'created_at' => $item->created_at->format('d F Y'),
                    ];
                }
            }
            
            $activities[] = [
                'description' => $item->description,
                'causer_name' => $user->name,
                'causer_role' => $user->role->name,
                'created_at' => $item->created_at->format('d F Y'),
            ];

        };
        
        return collect($activities)->take(10)->toArray();
    }
}