<?php

namespace App\Console\Commands;

use App\Domain\TJSL\MasterData\Models\Covenant;
use Illuminate\Console\Command;

class ReminderCovenantJatuhTempoTjsl extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reminder:covenant-jatuh-tempo-tjsl';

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
    public function __construct()
    {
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

        $covenantList = Covenant::with(['covenantDetails', 'proposal'])
            ->whereHas('proposal', function ($query) use ($currentYear) {
                $query->whereHas('assessment', function ($q) use ($currentYear) {
                    $q->where('tahun_penyaluran', $currentYear);
                });
            })
            ->get();

        if ($covenantList->isEmpty()) {
            // Custom error log file creation
            $logDir = storage_path('logs/covenants');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-backupanggaran.log';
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
                $daysRemaining = (strtotime($dueDate) - strtotime(date('Y-m-d'))) / 86400;
                if (in_array($daysRemaining, [1, 2, 3])) {
                    // Send email to the responsible person
                    // Assuming there's a method sendReminderEmail in the Covenant model
                    $covenant->sendReminderEmail($detail, $daysRemaining);
                }
            }
        };
    }
}
