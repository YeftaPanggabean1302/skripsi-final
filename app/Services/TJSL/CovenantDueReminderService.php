<?php

namespace App\Services\TJSL;

use App\Domain\IAM\Models\User;
use Illuminate\Support\Facades\Mail;
use App\Domain\TJSL\MasterData\Models\Covenant;
use App\Domain\TJSL\Notification\ReminderTJSl;

class CovenantDueReminderService
{

    public function sendDueReminder(Covenant $covenant, $detail, $daysRemaining = null, $systemNotification = false): void
    {
        $proposal     = $covenant->proposal;
        $namaDokumen  = $detail->nama_dokumen ?? $detail->name ?? 'Dokumen Covenant';
        $user         = User::find($covenant->created_by);

        // normalize daysRemaining to integer if provided
        $daysRemainingNormalized = is_numeric($daysRemaining) ? (int) round($daysRemaining) : null;

        $data = [
            'header'         => 'Dokumen Covenant Jatuh Tempo',
            'adminUserName'  => $user->name,
            'proposalNumber' => $proposal->no_proposal ?? "-",
            'namaDokumen'    => $namaDokumen,
            'daysRemaining'  => $daysRemainingNormalized,
        ];

        Mail::send('emails.covenant_document_jatuh_tempo', $data, function ($message) use ($user, $namaDokumen) {
            $message->to($user->email, $user->name)
                ->subject('Dokumen Covenant Jatuh Tempo - ' . $namaDokumen);
        });

        if ($systemNotification) {
            $dueDate = $detail->tanggal_jatuh_tempo ?? null;

            $dataSystemNotification = [
                'requestable_type' => $covenant::class,
                'requestable_id' => $covenant->id,
                'message' => 'Dokumen Covenant ' . ($detail->nama_dokumen ?? $detail->name ?? 'Dokumen Covenant') . ' telah jatuh tempo pada ' . date('d-m-Y', strtotime($dueDate)) . '.' . '<a style="color: #007bff;" href="' . route('tjsl.covenant.detail', $covenant->id) . '"> Lihat Detail</a>',
                'to_user' => json_encode([$covenant->created_by]),
            ];

            ReminderTJSl::create($dataSystemNotification);
        }
    }
}
