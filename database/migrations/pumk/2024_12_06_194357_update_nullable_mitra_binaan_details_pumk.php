<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateNullableMitraBinaanDetailsPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('mitra_binaan_details_pumk', function (Blueprint $table) {
            // Make columns nullable, except id_mitra_binaan_details
            $table->string('nama_mitra_binaan')->nullable()->change();
            $table->string('nik')->nullable()->change();
            $table->text('alamat_mitra_binaan')->nullable()->change();
            $table->string('nomor_telepon')->nullable()->change();
            $table->string('jenis_usaha')->nullable()->change();
            $table->unsignedBigInteger('id_sektor_penyaluran')->nullable()->change();
            $table->decimal('jumlah_pembiayaan', 15, 2)->nullable()->change();
            // $table->timestamp('created_at')->nullable()->change();
            // $table->timestamp('updated_at')->nullable()->change();
            // $table->softDeletes(); // Ensures 'deleted_at' column is nullable
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('mitra_binaan_details_pumk', function (Blueprint $table) {
            // Reverse the nullable changes
            $table->string('nama_mitra_binaan')->nullable(false)->change();
            $table->string('nik')->nullable(false)->change();
            $table->text('alamat_mitra_binaan')->nullable(false)->change();
            $table->string('nomor_telepon')->nullable(false)->change();
            $table->string('jenis_usaha')->nullable(false)->change();
            $table->unsignedBigInteger('id_sektor_penyaluran')->nullable(false)->change();
            $table->decimal('jumlah_pembiayaan', 15, 2)->nullable(false)->change();
            // $table->timestamp('created_at')->nullable(false)->change();
            // $table->timestamp('updated_at')->nullable(false)->change();
            // $table->dropSoftDeletes(); // Remove 'deleted_at' column if necessary
        });
    }
}
