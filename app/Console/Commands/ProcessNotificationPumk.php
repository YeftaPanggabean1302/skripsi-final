<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\NotificationPumkService;

class ProcessNotificationPumk extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'notifications:process-pumk';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Process PUMK notifications based on their trigger types';

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $service = new NotificationPumkService();
        $processed = $service->processNotifications();

        $this->info("Processed {$processed} notifications");
        return 0;
    }
}
