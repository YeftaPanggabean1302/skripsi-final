<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateMitraBinaanDetailsPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::rename('mitra_binaan_pumk', 'mitra_binaan_details_pumk');

        // Update the table structure
        Schema::table('mitra_binaan_details_pumk', function (Blueprint $table) {
            $table->renameColumn('id', 'id_mitra_binaan_details');
            $table->unsignedBigInteger('id_mitra_binaan')->nullable()->after('id_mitra_binaan_details');
            $table->unsignedBigInteger('id_sektor_penyaluran')->nullable()->after('id_mitra_binaan');

            $table->string('nik')->nullable()->after('nama_mitra_binaan');
            $table->string('jenis_usaha')->nullable()->after('nomor_telepone');
            $table->unsignedBigInteger('sektor_penyaluran')->nullable()->after('jenis_usaha');
            $table->decimal('jumlah_pembiayaan', 15, 2)->nullable()->after('sektor_penyaluran');

            // Remove unnecessary columns if they don't match the new schema
            $table->dropColumn([
                'jabatan',
                'nama_pic',
                'nama_akun_rekening_bank',
                'nama_bank',
                'nomor_rekening_bank',
                'kantor_cabang_bank',
            ]);

            // Add foreign keys
            $table->foreign('id_mitra_binaan')->references('id')->on('mitra_binaan')->onDelete('cascade');
            $table->foreign('id_sektor_penyaluran')->references('id')->on('sektor_penyaluran')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        // Revert the changes
        Schema::table('mitra_binaan_details_pumk', function (Blueprint $table) {
            $table->renameColumn('id_mitra_binaan_details', 'id');
            $table->dropColumn('id_mitra_binaan');
            $table->dropColumn('id_sektor_penyaluran');
            $table->dropColumn('nik');
            $table->dropColumn('jenis_usaha');
            $table->dropColumn('sektor_penyaluran');
            $table->dropColumn('jumlah_pembiayaan');

            $table->string('jabatan')->nullable();
            $table->string('nama_pic')->nullable();
            $table->string('nama_akun_rekening_bank')->nullable();
            $table->string('nama_bank')->nullable();
            $table->string('nomor_rekening_bank')->nullable();
            $table->string('kantor_cabang_bank')->nullable();
        });

        // Rename the table back
        Schema::rename('mitra_binaan_details_pumk', 'mitra_binaan_pumk');
    }
}
