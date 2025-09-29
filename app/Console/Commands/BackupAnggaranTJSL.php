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
            $monthYear = $curYear . '_' . date('m');
            $anggaranTjsl->month_year = $monthYear;

            // Prepare header identifiers & values
            $headerAttrs = [
                'anggaran_tjsl_id' => $anggaranTjsl->id,
                'month_year' => $monthYear
            ];
            $headerValues = [
                'total_alokasi' => $anggaranTjsl->total_alokasi,
                'total_komitmen' => $anggaranTjsl->total_komitmen,
                'total_realisasi' => $anggaranTjsl->total_realisasi,
                'total_sisa_anggaran' => $anggaranTjsl->total_sisa_anggaran,
                'status_id' => $anggaranTjsl->status_id
            ];

            // Check existing backup header
            $existingBackup = DB::table('anggaran_tjsl_backup')
                ->where($headerAttrs)
                ->first();

            if ($existingBackup) {
                // Update existing backup header (preserve created_at)
                DB::table('anggaran_tjsl_backup')
                    ->where('id', $existingBackup->id)
                    ->update(array_merge($headerValues, ['updated_at' => now()]));
                $backupId = $existingBackup->id;
            } else {
                // Insert new backup header
                $backupId = DB::table('anggaran_tjsl_backup')->insertGetId(array_merge(
                    $headerAttrs,
                    $headerValues,
                    ['created_at' => now(), 'updated_at' => now(), 'created_by' => 1]
                ));
            }

            // Upsert detail rows
            foreach ($anggaranTjsl->anggaranDetails as $detail) {
                $detailAttrs = [
                    'anggaran_tjsl_backup_id' => $backupId,
                    'anggaran_tjsl_id' => $detail->anggaran_tjsl_id,
                    'tema_id' => $detail->tema_id,
                ];

                $existingDetail = DB::table('anggaran_detail_tjsl_backup')->where($detailAttrs)->first();

                $detailData = [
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
                    'updated_at' => now(),
                    'created_by' => $detail->created_by
                ];

                if ($existingDetail) {
                    // Update existing detail (do not overwrite original created_at)
                    DB::table('anggaran_detail_tjsl_backup')->where('id', $existingDetail->id)->update($detailData);
                } else {
                    // Insert new detail (preserve original created_at from source)
                    DB::table('anggaran_detail_tjsl_backup')->insert(array_merge($detailAttrs, $detailData, ['created_at' => $detail->created_at]));
                }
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
