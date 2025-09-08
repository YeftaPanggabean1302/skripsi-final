<?php

namespace App\Console\Commands;

use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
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
        $curMonth = date('m');

        // Get data anggaran TJSl Current Year
        $anggaran = AnggaranTjsl::where('tahun', $curYear)->first();
        $sektor_penyaluran = DB::table('sektor_penyaluran_regulator_progress_bar_tjsl')->where('month_year', $curYear . '_' . $curMonth)->exists();

        // if Empty than update sektor_penyaluran_regulator_progress_bar_tjsl
        try {

            DB::beginTransaction();

            if (!$anggaran) {
                $update = Progress::where('month_year', $curYear . '_' . $curMonth)->update([
                    'month_year' => $curYear . '_' . $curMonth,
                    'realisasi' => 0,
                    'komitmen' => 0,
                    'created_at' => now(),
                    'updated_at' => now(),
                    'created_by' => 1
                ]);
            }

            // If not empty than update if the data exist and insert if data not exist
            if ($anggaran) {

                if ($sektor_penyaluran) {
                    $update = Progress::where('month_year', $curYear . '_' . $curMonth)->update([
                        'month_year' => $curYear . '_' . $curMonth,
                        'realisasi' => $anggaran->total_realisasi ?? 0,
                        'komitmen' => $anggaran->total_komitmen ?? 0,
                        'created_at' => now(),
                        'updated_at' => now(),
                        'created_by' => 1
                    ]);
                } else {
                    $insert = Progress::create([
                        'month_year' => $curYear . '_' . $curMonth,
                        'realisasi' => $anggaran->total_realisasi ?? 0,
                        'komitmen' => $anggaran->total_komitmen ?? 0,
                        'created_at' => now(),
                        'updated_at' => now(),
                        'created_by' => 1
                    ]);
                }
            }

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
