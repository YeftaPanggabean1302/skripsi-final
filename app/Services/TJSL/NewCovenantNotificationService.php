<?php

namespace App\Services\TJSL;

use App\Domain\IAM\Models\User;
use App\Domain\TJSL\MasterData\Models\Covenant;
use App\Domain\TJSL\Notification\ReminderTJSl as NotificationReminderTJSl;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class NewCovenantNotificationService
{
    protected string $permission = 'tjsl-covenant-approve';

    protected function recipients()
    {
        return User::query()
            ->where(function ($q) {
                $q->whereHas('role.permissions', function ($p) {
                    $p->where('key', 'tjsl-covenant-approve');
                });
            })
            ->whereNotNull('email')
            ->get()
            ->unique('email');
    }

    public function send(Covenant $covenant, $systemNotification = false): void
    {
        $recipients = $this->recipients();

        if ($recipients->isEmpty()) {
            Log::info('NewCovenantNotificationService: no recipients found for permission ' . $this->permission);
            return;
        }

        $proposal   = $covenant->proposal;
        $recipientsRole = $recipients->pluck('role_id')->unique();
        $lembaga    = optional($proposal)->lembagaPenerimaBantuan;
        $assessment = optional($proposal)->assessment;

        $data = [
            'covenantName'     => $covenant->nama_covenant ?? $covenant->nama_covenant_lainnya,
            'lembagaName'      => optional($lembaga)->nama,
            'periode'          => $covenant->periode,
            'tahunPenyaluran'  => optional($assessment)->tahun_penyaluran,
            'createdByName'    => optional($covenant->creator)->name ?? '-',
            'detailUrl'        => route('tjsl.covenant.detail', ['id' => $covenant->id]),
        ];

        foreach ($recipients as $user) {
            try {
                Mail::send('emails.covenant_new_created', $data + [
                    'recipientName' => $user->name,
                ], function ($m) use ($user, $data) {
                    $m->to($user->email, $user->name)
                        ->subject('Covenant Baru Dibuat: ' . ($data['covenantName'] ?? '-'));
                });
            } catch (\Throwable $e) {
                // Custom error log file creation
                $logDir = storage_path('logs/email-errors');
                if (!is_dir($logDir)) {
                    mkdir($logDir, 0777, true);
                }
                $logFile = $logDir . '/' . date('Ymd') . '-error-backupanggaran.log';
                file_put_contents(
                    $logFile,
                    '[' . date('Y-m-d H:i:s') . '] ' . $e->getMessage() . PHP_EOL,
                    FILE_APPEND
                );
            }
        }

        if ($systemNotification) {
            $dataSystemNotification = [
                'requestable_type' => $covenant::class,
                'requestable_id' => $covenant->id,
                'message' => 'Pengajuan covenant baru "' . ($data['covenantName'] ?? '-') . '" menunggu persetujuan Anda. Klik untuk melihat detail covenant.' . ' <a style="color: #007bff;" href="' . route('tjsl.covenant.detail', $covenant->id) . '  ">Lihat Disini</a>',
                'to_role' => json_encode($recipientsRole->toArray()),
            ];

            NotificationReminderTJSl::create($dataSystemNotification);
        }
    }
}
