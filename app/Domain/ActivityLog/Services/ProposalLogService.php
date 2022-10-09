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
        $activities = [];
        $proposal = $this->proposalCrudApplication->find($id);

        $proposalActivity = $proposal->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->get();
        $user = User::where('id', (int)$proposalActivity->first()->causer_id)
            ->with('role')
            ->first();
        
        foreach ($proposalActivity as $item) {
            $properties = $item->properties->toArray();
            $phase = null;
            if (array_key_exists('phase', $properties['attributes'])) {
                $phase = ucwords(strtolower($properties['attributes']['phase']));
            }

            if ($user->id != $item->causer_id) {
                $user = User::where('id', $item->causer_id)->with('role')->first();
            }

            if (array_key_exists('is_rejected', $properties['attributes']) && $properties['attributes']['is_rejected'] == 1) {
                $activities [] = insertLogArray('Proposal di tolak', 
                $item->created_at, 
                $user);
                continue;
            }

            if ($phase) {
                if ($phase == ProposalPhaseType::DONE) {
                    $activities [] = insertLogArray('Proposal ' . $phase, 
                    $item->created_at, 
                    $user);
                    continue;
                }

                $activities [] = insertLogArray('Proposal Masuk tahap ' . $phase, 
                    $item->created_at, 
                    $user);
                
                if (array_key_exists('old', $properties)) {
                    $activities [] = insertLogArray('Proposal tahap ' . ucwords(strtolower($properties['old']['phase'])) . ' di approve', 
                        $item->created_at,
                        $user);
                }
            } 
            
            $activities [] = insertLogArray($item->description, 
            $item->created_at,  
            $user);
        }

        return collect($activities)->take(10)->toArray();
    }
}