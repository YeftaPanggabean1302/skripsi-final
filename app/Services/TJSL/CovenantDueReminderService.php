<?php

namespace App\Services\TJSL;

use App\Domain\IAM\Models\User;
use Illuminate\Support\Facades\Mail;
use App\Domain\TJSL\MasterData\Models\Covenant;

class CovenantDueReminderService
{

    public function sendDueReminder(Covenant $covenant, $detail, $daysRemaining = null): void
    {
        $proposal     = $covenant->proposal;
        $assessment   = $proposal?->assessment;
        $proposalNumber = $proposal->nomor_proposal ?? $proposal->number ?? '-';
        $namaDokumen  = $detail->nama_dokumen ?? $detail->name ?? 'Dokumen Covenant';
        $user         = User::find($covenant->created_by);

        // normalize daysRemaining to integer if provided
        $daysRemainingNormalized = is_numeric($daysRemaining) ? (int) round($daysRemaining) : null;

        $data = [
            'header'         => 'Dokumen Covenant Jatuh Tempo',
            'adminUserName'  => $user->name,
            'proposalNumber' => $proposalNumber,
            'namaDokumen'    => $namaDokumen,
            'daysRemaining'  => $daysRemainingNormalized,
        ];

        Mail::send('emails.covenant_document_jatuh_tempo', $data, function ($message) use ($user, $namaDokumen) {
            $message->to($user->email, $user->name)
                ->subject('Dokumen Covenant Jatuh Tempo - ' . $namaDokumen);
        });
    }
}
