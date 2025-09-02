<?php

namespace App\Console\Commands;

use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class BackupAnggaranTJSL extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'backup:anggaran-tjsl';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Script For Backup Anggaran TJSL every last day of the month';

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

        try {

            DB::beginTransaction();

            // Get Current Anggaran TJSL
            $anggaranTjsl = AnggaranTjsl::where('tahun', $curYear)->first();

            if (!$anggaranTjsl) {
                // Throw to catch section
                throw new \Exception('Data Anggaran TJSL tidak ditemukan, Tahun : ' . $curYear);
            }

            // Add month_year
            $anggaranTjsl->month_year = $curYear . '_' . date('m');

            // Save to Backup
            $saveBackup = DB::table('anggaran_tjsl_backup')->insertGetId(
                [
                    'anggaran_tjsl_id' => $anggaranTjsl->id,
                    'month_year' => $anggaranTjsl->month_year,
                    'total_alokasi' => $anggaranTjsl->total_alokasi,
                    'total_komitmen' => $anggaranTjsl->total_komitmen,
                    'total_realisasi' => $anggaranTjsl->total_realisasi,
                    'total_sisa_anggaran' => $anggaranTjsl->total_sisa_anggaran,
                    'status_id' => $anggaranTjsl->status_id,
                    'created_at' => now(),
                    'updated_at' => now(),
                    'created_by' => 1
                ]
            );

            // Get ID from Save Backup for saving data detail (anggaran_detail_tjsl_backup)
            $backupId = $saveBackup;

            foreach ($anggaranTjsl->anggaranDetails as $detail) {
                DB::table('anggaran_detail_tjsl_backup')->insert(
                    [
                        'anggaran_tjsl_backup_id' => $backupId,
                        'anggaran_tjsl_id' => $detail->anggaran_tjsl_id,
                        'tema_id' => $detail->tema_id,
                        'alokasi' => $detail->alokasi,
                        'alokasi_persen' => $detail->alokasi_persen,
                        'komitmen' => $detail->komitmen,
                        'komitmen_persen' => $detail->komitmen_persen,
                        'realisasi' => $detail->realisasi,
                        'realisasi_persen' => $detail->realisasi_persen,
                        'sisa_anggaran_komitmen' => $detail->sisa_anggaran_komitmen,
                        'sisa_anggaran_komitmen_persen' => $detail->sisa_anggaran_komitmen_persen,
                        'sisa_anggaran_realisasi' => $detail->sisa_anggaran_realisasi,
                        'sisa_anggaran_realisasi_persen' => $detail->sisa_anggaran_realisasi_persen,
                        'sisa_anggaran_alokasi' => $detail->sisa_anggaran_alokasi,
                        'keterangan' => $detail->keterangan,
                        'created_at' => $detail->created_at,
                        'updated_at' => $detail->updated_at,
                        'created_by' => $detail->created_by
                    ]
                );
            }

            DB::commit();

        } catch (\Throwable $th) {
            DB::rollBack();

            // Custom error log file creation
            $logDir = storage_path('logs/backupAnggaran');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-backupanggaran.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . $th->getMessage() . PHP_EOL,
                FILE_APPEND
            );
        }
    }
}
