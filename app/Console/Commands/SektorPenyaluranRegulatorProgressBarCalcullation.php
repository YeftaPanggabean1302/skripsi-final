<?php

namespace App\Console\Commands;

use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Domain\TJSL\MasterData\Models\MemoPayung;
use App\Domain\TJSL\MasterData\Models\MemoPenyaluran;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\SektorPenyaluran\Regulator\Progress;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class SektorPenyaluranRegulatorProgressBarCalcullation extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sektor-penyaluran:regulator-progress-bar-calculation';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = "Calculate the progress bar for sektor penyaluran regulator";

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
        // Current Year
        $curYear = date('Y');
        $curMonth = str_pad(date('n'), 2, '0', STR_PAD_LEFT);
        $komitmen = 0;
        $realisasi = 0;

        // Get Memo Payung data for Memo Penyaluran
        $memo_payung = MemoPayung::where('tahun', $curYear)->pluck('id')->first();

        if (is_null($memo_payung)) {
            // Custom error log file creation
            $logDir = storage_path('logs/sektor_penyaluran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-progressbar.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . 'No Memo Payung found for current year' . PHP_EOL,
                FILE_APPEND
            );
        }

        // Get data Memo Penyaluran with current Year Memo Payung
        $memo_penyaluran = MemoPenyaluran::where('memo_payung_id', $memo_payung)->get()->pluck('penyaluran_ke');

        if ($memo_penyaluran->isEmpty()) {
            // Custom error log file creation
            $logDir = storage_path('logs/sektor_penyaluran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-progressbar.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . 'No Memo Penyaluran found for current year' . PHP_EOL,
                FILE_APPEND
            );
        }

        // Get Regulator id
        $regulator_id = JenisStakeholder::where('nama', 'Regulator')->pluck('id')->first();

        if (is_null($regulator_id)) {
            // Custom error log file creation
            $logDir = storage_path('logs/sektor_penyaluran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-progressbar.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . 'No Regulator found' . PHP_EOL,
                FILE_APPEND
            );
        }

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

        // Get Assessment that only Regulator for Komitmen
        $assessmentList = AssessmentTJSL::where('tahun_penyaluran', $curYear)
            ->whereIn('status_id', $status_id)
            ->whereHas('proposal.stakeholder', function ($query) use ($regulator_id) {
                $query->where('jenis_stakeholder_id', $regulator_id);
            });

        $komitmen = $assessmentList->sum('jumlah_bantuan_disetujui');

        // Get realisasi from spm_pum with status Diproses or Selesai, sum nominal from fpkk_termin_tjsl where kwitansi is not null
        $realisasi = 0;
        $assessmentList->each(function ($assessment) use (&$realisasi, $status_id) {
            // Only spm_pum with status Diproses or Selesai
            $spmPum = $assessment->proposal->spmPum()
                ->whereIn('status_id', $status_id)
                ->get();

            foreach ($spmPum as $spm) {

                // Sum nominal from fpkk_termin_tjsl where kwitansi is not null
                $sumNominal = $spm->termins()
                    ->whereNotNull('kwitansi')
                    ->sum('nominal');
                $realisasi += $sumNominal;
            }
        });

        DB::beginTransaction();

        try {

            // Save progress bar data
            Progress::updateOrCreate(
                ['month_year' => $curYear . '_' . $curMonth],
                [
                    'realisasi' => $realisasi,
                    'komitmen' => $komitmen,
                    'created_at' => now(),
                    'updated_at' => now(),
                    'created_by' => 1,
                    'updated_by' => 1
                ]
            );

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();

            // Custom error log file creation
            $logDir = storage_path('logs/sektor_penyaluran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-progressbar.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . $th->getMessage() . PHP_EOL,
                FILE_APPEND
            );
        }
    }
}
