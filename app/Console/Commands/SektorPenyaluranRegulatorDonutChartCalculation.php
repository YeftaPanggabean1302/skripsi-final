<?php

namespace App\Console\Commands;

use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Domain\TJSL\MasterData\Models\Spm_Pum;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\SektorPenyaluran\Regulator\Realisasi;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class SektorPenyaluranRegulatorDonutChartCalculation extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sektor:penyaluran-regulator-donut-chart-calculation';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Calculate the Donut chart for sektor penyaluran regulator';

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
        $curYear = date('Y');

        // Get data status 'Selesai' & 'Diproses'
        $status = ['Selesai', 'Diproses'];
        $status_id = StatusTJSL::whereIn('status', $status)->pluck('id');

        if ($status_id->isEmpty()) {
            // Custom error log file creation
            $logDir = storage_path('logs/sektor_penyaluran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-progressbar.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . 'No status found for Selesai or Diproses' . PHP_EOL,
                FILE_APPEND
            );
        }

        // Get Only data Regulator
        $regulator = JenisStakeholder::where('nama', 'Regulator')->pluck('id')->first();

        if (is_null($regulator)) {
            // Custom error log file creation
            $logDir = storage_path('logs/sektor_penyaluran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-progressbar.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . 'No regulator found' . PHP_EOL,
                FILE_APPEND
            );
        }

        // Get data SPM/PUM and Assessment for current year and status, joined by proposal_id
        $spm_pum = Spm_Pum::whereIn('status_id', $status_id)
            ->whereHas('proposal.assessment', function ($query) use ($curYear, $status_id, $regulator) {
            $query->where('tahun_penyaluran', $curYear)
                ->whereIn('status_id', $status_id);
            })
            ->whereHas('proposal.stakeholder', function ($query) use ($regulator) {
                $query->where('jenis_stakeholder_id', $regulator);
            })
            ->get();


        if ($spm_pum->isEmpty()) {
            // Custom error log file creation
            $logDir = storage_path('logs/sektor_penyaluran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-progressbar.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . 'No data SPM/PUM found for current year' . PHP_EOL,
                FILE_APPEND
            );
        }

        // Loops through spm_pum proposal to get data
        foreach ($spm_pum as $item) :

            foreach ($item->proposal->fpkk->termins as $termin) {
                // Make insert or update to table : sektor_penyaluran_regulator_donut_and_barchart_tjsl
                Realisasi::updateOrInsert(
                    [
                        'tahun' => $curYear,
                        'spm_pum_id' => $item->id,
                        'termin_id' => $termin->id,
                        'tema_id' => $item->proposal->assessment->tema_id,
                        'stakeholder_id' => $item->proposal->stakeholder_id,
                        'wilayah_id' => $item->proposal->wilayah_id,
                    ],
                    [
                        'realisasi' => $termin->kwitansi ? $termin->nominal : 0,
                        'created_by' => 1,
                        'created_at' => now(),
                        'updated_by' => 1,
                        'updated_at' => now(),
                    ]
                );
            }
        endforeach;

    }
}

