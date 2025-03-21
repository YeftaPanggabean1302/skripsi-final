<?php

namespace App\Console\Commands;

use App\Domain\PUMK\Dashboard\Traits\DashboardTraits;
use Illuminate\Console\Command;

class outstanding_dashboard_pumk extends Command
{

    use DashboardTraits;

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'outstanding:dashboard-pumk';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Calcullate percentage Outstanding Dashboard PUMK';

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
        $this->outstandingUpdate();
        return 0;
    }
}
