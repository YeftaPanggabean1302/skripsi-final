<?php

namespace App\Services;

use App\Domain\IAM\Models\User;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class LembagaPenerimaBantuanNotificationDokumen
{
    /**
     * Send email notification when documents are uploaded.
     *
     * @param int $lembagaId
     * @return void
     */
    public function sendOnUploadDokumen(int $lembagaId): void
    {
        // Get role with permission tjsl-lembaga-penerima-bantuan-approve
        $approvers = User::whereHas('role', function ($query) {
            $query->whereHas('permissions', function ($q) {
                $q->where('key', 'tjsl-lembaga-penerima-bantuan-approve');
            });
        })->get();

        // If empty than return
        if ($approvers->isEmpty()) {
            Log::warning('No approvers found for lembaga penerima bantuan notification.');
            return;
        }

        // Send email notification to each approver with views
        foreach ($approvers as $approver) {

            try {
                $emailData = [
                    'namaPenerima' => $approver->name,
                    'namaLembaga' => LembagaPenerimaBantuan::find($lembagaId)->nama ?? 'Unknown Lembaga',
                ];

                Mail::send('emails.lembaga_penerima_dokumen_upload', $emailData, function ($message) use ($approver) {
                    $message->to($approver->email)
                        ->subject('Dokumen Lembaga Penerima Bantuan Diupload');
                });
            } catch (\Exception $e) {
                Log::error('Error sending lembaga penerima bantuan upload email: ' . $e->getMessage());
            }
        }
    }
}
