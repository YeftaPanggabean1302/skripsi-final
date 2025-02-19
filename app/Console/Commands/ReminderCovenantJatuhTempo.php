<?php

namespace App\Console\Commands;

use App\Domain\PUMK\MasterData\Models\CovenantDetail;
use App\Domain\PUMK\Reminder\ReminderModel;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ReminderCovenantJatuhTempo extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'remindercovenantjatuhtempo:check';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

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
        try{
            DB::beginTransaction();
            // Ambil data covenant yang belum upload file
            $covenantDetails = CovenantDetail::whereNull('tanggal_pemenuhan')->get();
            foreach ($covenantDetails as $covenantDetail):
                $covenantDetail->setReminderJatuhTempo();
            endforeach;
            DB::commit();
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error create new covenant reminder data : ' . $th->getMessage());
        }
        return 0;
    }
}
