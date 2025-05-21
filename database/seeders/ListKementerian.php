<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ListKementerian extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $data = [
            ['value' => 'koordinator_bidang_politik_dan_keamanan', 'name' => 'Kementerian Koordinator Bidang Politik dan Keamanan'],
            ['value' => 'koordinator_bidang_hukum_hak_asasi_manusia_imigrasi_dan_pemasyarakatan', 'name' => 'Kementerian Koordinator Bidang Hukum, Hak Asasi Manusia, Imigrasi, dan Pemasyarakatan'],
            ['value' => 'koordinator_bidang_perekonomian', 'name' => 'Kementerian Koordinator Bidang Perekonomian'],
            ['value' => 'koordinator_bidang_pembangunan_manusia_dan_kebudayaan', 'name' => 'Kementerian Koordinator Bidang Pembangunan Manusia dan Kebudayaan'],
            ['value' => 'koordinator_bidang_infrastruktur_dan_pembangunan_kewilayahan', 'name' => 'Kementerian Koordinator Bidang Infrastruktur dan Pembangunan Kewilayahan'],
            ['value' => 'koordinator_bidang_pemberdayaan_masyarakat', 'name' => 'Kementerian Koordinator Bidang Pemberdayaan Masyarakat'],
            ['value' => 'koordinator_bidang_pangan', 'name' => 'Kementerian Koordinator Bidang Pangan'],
            ['value' => 'sekretaris_negara', 'name' => 'Kementerian Sekretaris Negara'],
            ['value' => 'dalam_negeri', 'name' => 'Kementerian Dalam Negeri'],
            ['value' => 'luar_negeri', 'name' => 'Kementerian Luar Negeri'],
            ['value' => 'pertahanan', 'name' => 'Kementerian Pertahanan'],
            ['value' => 'agama', 'name' => 'Kementerian Agama'],
            ['value' => 'hukum', 'name' => 'Kementerian Hukum'],
            ['value' => 'hak_asasi_manusi', 'name' => 'Kementerian Hak Asasi Manusi'],
            ['value' => 'imigrasi_dan_pemasyarakatan', 'name' => 'Kementerian Imigrasi dan Pemasyarakatan'],
            ['value' => 'pendidikan_dasar_dan_menengah', 'name' => 'Kementerian Pendidikan Dasar dan Menengah'],
            ['value' => 'pendidikan_tinggi_sains_dan_teknologi', 'name' => 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi'],
            ['value' => 'kebudayaan', 'name' => 'Kementerian Kebudayaan'],
            ['value' => 'kesehatan', 'name' => 'Kementerian Kesehatan'],
            ['value' => 'sosial', 'name' => 'Kementerian Sosial'],
            ['value' => 'ketenagakerjaan', 'name' => 'Kementerian Ketenagakerjaan'],
            ['value' => 'pelindungan_pekerja_migran_indonesia', 'name' => 'Kementerian Pelindungan Pekerja Migran Indonesia/Kepala Badan Pelindungan Pekerja Migran Indonesia'],
            ['value' => 'perindustrian', 'name' => 'Kementerian Perindustrian'],
            ['value' => 'perdagangan', 'name' => 'Kementerian Perdagangan'],
            ['value' => 'energi_dan_sumber_daya_mineral', 'name' => 'Kementerian Energi dan Sumber Daya Mineral'],
            ['value' => 'pekerjaan_umum', 'name' => 'Kementerian Pekerjaan Umum'],
            ['value' => 'perumahan_dan_kawasan_permukiman', 'name' => 'Kementerian Perumahan dan Kawasan Permukiman'],
            ['value' => 'desa_dan_pembangunan_daerah_tertinggal', 'name' => 'Kementerian Desa dan Pembangunan Daerah Tertinggal'],
            ['value' => 'transmigrasi', 'name' => 'Kementerian Transmigrasi'],
            ['value' => 'perhubungan', 'name' => 'Kementerian Perhubungan'],
            ['value' => 'komunikasi_dan_digital', 'name' => 'Kementerian Komunikasi dan Digital'],
            ['value' => 'pertanian', 'name' => 'Kementerian Pertanian'],
            ['value' => 'kehutanan', 'name' => 'Kementerian Kehutanan'],
            ['value' => 'kelautan_dan_perikanan', 'name' => 'Kementerian Kelautan dan Perikanan'],
            ['value' => 'agraria_dan_tata_ruang', 'name' => 'Kementerian Agraria dan Tata Ruang/Kepala Badan Pertanahan Nasional'],
            ['value' => 'perencanaan_pembangunan_nasional', 'name' => 'Kementerian Perencanaan Pembangunan Nasional/Kepala Badan Perencanaan Pembangunan Nasional'],
            ['value' => 'pendayagunaan_aparatur_negara_dan_reformasi_birokrasi', 'name' => 'Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi'],
            ['value' => 'badan_usaha_milik_negara', 'name' => 'Kementerian Badan Usaha Milik Negara'],
            ['value' => 'kependidikan_dan_pembangunan_keluarga', 'name' => 'Kementerian Kependudukan dan Pembangunan Keluarga/Kepala Badan Kependudukan dan Keluarga Berencana Nasional'],
            ['value' => 'lingkungan_hidup', 'name' => 'Kementerian Lingkungan Hidup/Kepala Badan Pengendalian Lingkungan Hidup'],
            ['value' => 'investasi_dan_hilirisasi', 'name' => 'Kementerian Investasi dan Hilirisasi/Kepala Badan Koordinasi Penanaman Modal'],
            ['value' => 'koperasi', 'name' => 'Kementerian Koperasi'],
            ['value' => 'usaha_mikro_kecil_dan_menengah', 'name' => 'Kementerian Usaha Mikro, Kecil, dan Menengah'],
            ['value' => 'pariwisata', 'name' => 'Kementerian Pariwisata'],
            ['value' => 'ekonomi_kreatif', 'name' => 'Kementerian Ekonomi Kreatif/Kepala Badan Ekonomi Kreatif'],
            ['value' => 'pemberdayaan_perempuan_dan_perlindungan_anak', 'name' => 'Kementerian Pemberdayaan Perempuan dan Perlindungan Anak'],
            ['value' => 'pemuda_dan_olahraga', 'name' => 'Kementerian Pemuda dan Olahraga'],
        ];

        foreach ($data as $row) {
            DB::table('list_kementerian_tjsl')->updateOrInsert(
                ['nama' => $row['name']],
                [
                    'nama' => $row['name'],
                    'created_by' => 1,
                    'updated_by' => 1,
                ]
            );
        }
    }
}
