<?php

namespace App\Console\Commands;

use App\Domain\PUMK\MasterData\Models\KartuAngsuranJadwal;
use Illuminate\Console\Command;

class SetStatusJadwalAngsuran extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'statusJadwalAngsuran:set';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Set Status Jatuh Tempo Angsuran';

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
        $jadwalAngsurans = KartuAngsuranJadwal::whereNull('upload_bukti_bayar')->get();
        foreach ($jadwalAngsurans as $jadwalAngsuran) {
            $jadwalAngsuran->setStatusJadwalAngsuran();
        }
        $this->info('Status Jatuh Tempo Angsuran telah diperbarui.');
    }
}
