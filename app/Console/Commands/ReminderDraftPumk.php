<?php

namespace App\Console\Commands;

use App\Domain\PUMK\Reminder\Traits\CheckPermission;
use Illuminate\Console\Command;

class ReminderDraftPumk extends Command
{

    use CheckPermission;

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reminderdraftpumk:check';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Check For Dokument Penyalur Draft Status More than 5 days!';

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
        $this->getReminderDraftDokumentPenyalur();
        return 0;
    }
}
