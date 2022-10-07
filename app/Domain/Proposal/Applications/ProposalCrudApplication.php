<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Services\ProposalService;

class ProposalCrudApplication
{
    public function __construct(
        private readonly ProposalService $proposalService,
    ) 
    {
    }

    /**
     * Create new data from attributes
     *
     * @param array $attributeValues
     * @return void
     * @throws \Throwable
     */
    public function create(array $attributeValues): void
    {
        $proposal = new Proposal();
        $proposal->fill($attributeValues);
        $this->proposalService->create($proposal);
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return Proposal
     */
    public function find(int $id): Proposal
    {
        return $this->proposalService->findById($id);
    }

    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributeValues): void
    {
        $proposal = $this->find($id);
        $proposal->fill($attributeValues);
        $this->proposalService->update($proposal);
    }

    /**
     * Delete data by ID
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id): void
    {
        $this->proposalService->delete($id);
    }

    /**
     * Get current proposal logs
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getProposalLogs(int $id): array
    {
        $proposal = $this->find($id);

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
                        'causer' => $user->role->name,
                        'created_at' => $item->created_at->format('d F Y'),
                    ];
                    continue;
                }
            }

            if ($phase) {
                if ($phase == ProposalPhaseType::DONE) {
                    $activities[] = [
                        'description' => 'Proposal ' . $phase,
                        'causer' => $user->role->name,
                        'created_at' => $item->created_at->format('d F Y'),
                    ];
                    continue;
                }
                $activities[] = [
                    'description' => 'Proposal Masuk tahap ' . $phase,
                    'causer' => $user->role->name,
                    'created_at' => $item->created_at->format('d F Y'),
                ];
            }
            
            $activities[] = [
                'description' => $item->description,
                'causer' => $user->role->name,
                'created_at' => $item->created_at->format('d F Y'),
            ];

        };

        return $activities;
    }
}
