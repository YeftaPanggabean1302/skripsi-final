<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class SmiCleanUploadFiles extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'smi:clean-upload-files';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'menghapus file yang sudah tidak terpakai';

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
     * @return void
     */
    public function handle(): void
    {
        try {
            $folders = File::directories(storage_path() . '/app/public');
            if (count($folders) > 0) {
                File::deleteDirectories(storage_path() . '/app/public');
                $this->info('Info: Berhasil menghapus upload-files pada folder storage');
            }
            $this->info('Info: upload-files pada folder storage sudah kosong');
        } catch (\Exception $exception) {
            $this->error('Fatal: ' . $exception->getMessage());
        }
    }
}
