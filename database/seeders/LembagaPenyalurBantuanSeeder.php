<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Seeder;
use Sentry\Tracing\Transaction;

class LembagaPenyalurBantuanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        
        DB:Transaction:(function () {
        DB::table('proposal_list_lembaga_penyalur_bantuan.tjsl')->insert([
            [
                'id' => 1,
                'proposal_id' => 1,
                'nama' => 'Lembaga Penyalur A',
                'alamat' => 'Jl. Contoh Alamat No. 1',
                'npwp' => '123456789012345',
                'nib' => '987654321098765',
                'email' => '@example.com',
                'master_lembaga_penyalur_bantuan_id' => 1,
            ],
            [
                'id' => 2,
                'proposal_id' => 2,
                'nama' => 'Lembaga Penyalur B',
                'alamat' => 'Jl. Contoh Alamat No. 2',
                'npwp' => '222222222222',
                'nib' => '111111111',
                'email' => '@example.com',
                'master_lembaga_penyalur_bantuan_id' => 2,
            ],
        
        ]);
        DB::table('master_lembaga_penyalur_bantuan.tjsl')->insert([
            [
                'id' => 1,
                'nama' => 'Master Penyalur c',
                'email' => '@example.com',  
                'npwp' => '33333',
                'nib' => '1234',
                'alamat'=>'Bandung',
                'latitude'=>'-6.914744',
                'longitude'=>'107.609810',
                'nama_akun_rekening'=>'Leonardo',
                'nomor_rekening'=>'1234567890',
                'bank'=>'Bank BCA',
                
            ],
            [
                'id' => 2,
                'nama' => 'Master Penyalur c',
                'email' => '@example.com',  
                'npwp' => '33333',
                'nib' => '1234',
                'alamat'=>'Bandung',
                'latitude'=>'-6.914744',
                'longitude'=>'107.609810',
                'nama_akun_rekening'=>'Leonardo',
                'nomor_rekening'=>'1234567890',
                'bank'=>'Bank BCA',
            ],
        ]);

    });
    }
}
