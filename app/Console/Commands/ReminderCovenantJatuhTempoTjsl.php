<?php

namespace App\Console\Commands;

use App\Domain\TJSL\MasterData\Models\Covenant;
use App\Domain\TJSL\Notification\ReminderTJSl;
use App\Services\TJSL\CovenantDueReminderService;
use Illuminate\Console\Command;

class ReminderCovenantJatuhTempoTjsl extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'covenant:covenant-jatuh-tempo-tjsl';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send reminder for covenant that is about to reach its due date';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct(
        protected CovenantDueReminderService $covenantDueReminderService
    ) {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        // Get list of covenants where tahun_penyaluran (from assessment) is on current year
        // Where the Covenant details H-1, H-2, and H-3 from its tanggal_jatuh_tempo
        // Send email to the responsible person

        $currentYear = date('Y');

        $covenantList = Covenant::with(['covenantDetails', 'proposal.assessment'])
            ->whereHas('proposal.assessment', function ($q) use ($currentYear) {
                $q->where('tahun_penyaluran', $currentYear);
            })
            ->get();

        if ($covenantList->isEmpty()) {
            // Custom error log file creation
            $logDir = storage_path('logs/covenants');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-covenant.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . $covenantList->count() . ' covenants found.' . PHP_EOL,
                FILE_APPEND
            );
        }

        // Loop through each covenant and check its details
        foreach ($covenantList as $covenant) {
            foreach ($covenant->covenantDetails as $detail) {
                $dueDate = $detail->tanggal_jatuh_tempo;
                if (!$dueDate) {
                    continue;
                }
                $daysRemaining = (strtotime($dueDate) - strtotime(date('Y-m-d'))) / 86400;

                // Only send on the exact due date; change to in_array($daysRemaining,[0,1,2,3]) if needed.
                if (in_array($daysRemaining, [0])) {
                    $this->covenantDueReminderService->sendDueReminder($covenant, $detail, $daysRemaining);
                }

                if (in_array($daysRemaining, [1, 2, 3])) {
                    $dataSystemNotification = [
                        'requestable_type' => $covenant::class,
                        'requestable_id' => $covenant->id,
                        'message' => 'Dokumen Covenant ' . ($detail->nama_dokumen ?? $detail->name ?? 'Dokumen Covenant') . ' akan jatuh tempo pada ' . date('d-m-Y', strtotime($dueDate)) . '.' . ($daysRemaining > 0 ? ' (' . $daysRemaining . ' hari lagi)' : '') . '<a style="color: #007bff;" href="' . route('tjsl.covenant.detail', $covenant->id) . '"> Lihat Detail</a>',
                        'to_user' => json_encode([$covenant->created_by]),
                    ];

                    ReminderTJSl::create($dataSystemNotification);
                }
            }
        };
    }
}
