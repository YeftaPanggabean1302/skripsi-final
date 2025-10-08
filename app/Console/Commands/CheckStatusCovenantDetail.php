<?php

namespace App\Console\Commands;

use App\Domain\TJSL\MasterData\Models\Covenant;
use Carbon\Carbon;
use Illuminate\Console\Command;

class CheckStatusCovenantDetail extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'covenantdetail:checkstatus';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Check and update the status of covenant details based on their due dates';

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
        $status = getStatusIdByNameTjsl('Diproses');
        $statusJatuhTempo = getStatusIdByNameTjsl('Jatuh Tempo');
        $statusBelumJatuhTempo = getStatusIdByNameTjsl('Belum Jatuh Tempo');
        // Custom error log file creation
        $logDir = storage_path('logs/covenant/updateStatus');

        // Get all Covenant that is on 'Diproses' status
        $covenants = Covenant::where('status_id', $status)->get();

        foreach ($covenants as $covenant) {
            foreach ($covenant->covenantDetails as $detail) {

                $dueDate = Carbon::parse($detail->tanggal_jatuh_tempo);

                if ($dueDate && $dueDate->isPast() && $detail->status_id === $statusBelumJatuhTempo) {
                    $detail->status_id = $statusJatuhTempo;
                    $detail->save();

                    if (!is_dir($logDir)) {
                        mkdir($logDir, 0777, true);
                    }

                    $logFile = $logDir . '/update_status_' . date('Y_m_d') . '.log';

                    file_put_contents(
                        $logFile,
                        "[" . date('Y-m-d H:i:s') . "] Updated Covenant Detail ID: {$detail->id} to 'Jatuh Tempo By System'\n",
                        FILE_APPEND
                    );
                }
            }
        }
    }
}
