<?php

namespace Database\Seeders;

use Illuminate\Support\Str;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Domain\MasterData\Models\Location;

class UpdateRegionJavaLocationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Location::where('region', 'Jabodetabek')
            ->chunk(30, function ($locations) {
                foreach ($locations as $location) {
                    if (Str::contains($location->province, ['Jawa Barat'])) {
                        DB::table('locations')->where('id', $location->id)->update([
                            'region' => 'Jawa',
                        ]);
                    }
                }
            });
    }
}
