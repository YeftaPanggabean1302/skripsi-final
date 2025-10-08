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

                // Exact due date handling (H-0)
                $daysRemaining = (strtotime($dueDate) - strtotime(date('Y-m-d'))) / 86400;

                if (in_array($daysRemaining, [0])) {
                    $this->covenantDueReminderService->sendDueReminder($covenant, $detail, $daysRemaining);
                }

                // Compute adjusted business-day notification dates for H-1, H-2, H-3
                $scheduledDates = []; // keyed by N => 'Y-m-d'
                $lastScheduled = null; // keep track to avoid collisions (must be strictly earlier)

                for ($n = 1; $n <= 3; $n++) {
                    $dt = new \DateTime($dueDate);
                    $dt->modify("-{$n} days");

                    // If it falls on weekend, move earlier to previous weekday
                    while (in_array((int)$dt->format('N'), [6, 7])) {
                        $dt->modify('-1 day');
                    }

                    // Ensure this scheduled date is strictly earlier than the previously scheduled (smaller n)
                    // If not, move earlier until it becomes strictly earlier and lands on a weekday.
                    while ($lastScheduled && $dt->format('Y-m-d') >= $lastScheduled) {
                        $dt->modify('-1 day');
                        while (in_array((int)$dt->format('N'), [6, 7])) {
                            $dt->modify('-1 day');
                        }
                    }

                    $scheduledDates[$n] = $dt->format('Y-m-d');
                    $lastScheduled = $scheduledDates[$n];
                }

                // If today matches any of the scheduledDates, create system notification with correct "hari lagi"
                $today = date('Y-m-d');
                $testData = [];

                foreach ([1, 2, 3] as $n) {
                    if (isset($scheduledDates[$n]) && $scheduledDates[$n] === $today) {
                        $dataSystemNotification = [
                            'requestable_type' => $covenant::class,
                            'requestable_id' => $covenant->id,
                            'message' => 'Dokumen Covenant ' . ($detail->nama_dokumen ?? $detail->name ?? 'Dokumen Covenant') . ' akan jatuh tempo pada ' . date('d-m-Y', strtotime($dueDate)) . '. (' . $n . ' hari lagi) <a style="color: #007bff;" href="' . route('tjsl.covenant.detail', $covenant->id) . '"> Lihat Detail</a>',
                            'to_user' => json_encode([$covenant->created_by]),
                        ];
                        ReminderTJSl::create($dataSystemNotification);
                    }
                }
            }
        };
    }
}
