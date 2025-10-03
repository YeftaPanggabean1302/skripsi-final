<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class UserTestTJSL extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
		$now = Carbon::now();

		$users = [
			[
				'name' => 'Ramona Harimurti',
				'email' => 'ramona.h@example.com',
				'phone' => '+628111000001',
				'password' => Hash::make('Smijan2016'),
				'created_at' => $now,
				'updated_at' => $now,
			],
			[
				'name' => 'Aldy N. Sigit',
				'email' => 'aldy.sigit@example.com',
				'phone' => '+628111000002',
				'password' => Hash::make('Smijan2016'),
				'created_at' => $now,
				'updated_at' => $now,
			],
			[
				'name' => 'Hendriko L. W',
				'email' => 'hendriko.w@example.com',
				'phone' => '+628111000003',
				'password' => Hash::make('Smijan2016'),
				'created_at' => $now,
				'updated_at' => $now,
			],
			[
				'name' => 'Muhammad Sapuri',
				'email' => 'muhammad.sapuri@example.com',
				'phone' => '+628111000004',
				'password' => Hash::make('Smijan2016'),
				'created_at' => $now,
				'updated_at' => $now,
			],
			[
				'name' => 'Eka Nugraha Sigit',
				'email' => 'eka.sigit@example.com',
				'phone' => '+628111000005',
				'password' => Hash::make('Smijan2016'),
				'created_at' => $now,
				'updated_at' => $now,
			],
			[
				'name' => 'Leonardus Yoritomo A',
				'email' => 'leonardus.y@example.com',
				'phone' => '+628111000006',
				'password' => Hash::make('Smijan2016'),
				'created_at' => $now,
				'updated_at' => $now,
			],
		];

		// Insert new users or update existing ones (matched by email)
		foreach ($users as $user) {
			$existing = DB::table('users')->where('email', $user['email'])->first();

			if ($existing) {
				// Update fields; preserve existing created_at
				DB::table('users')->where('email', $user['email'])->update([
					'name' => $user['name'],
					'phone' => $user['phone'],
					'password' => $user['password'],
					'updated_at' => $now,
				]);
			} else {
				DB::table('users')->insert($user);
			}
		}
    }
}
