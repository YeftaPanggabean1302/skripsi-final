<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeTablePermissionOnAllLembagaPenyaluranTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penyaluran_pumk', function (Blueprint $table) {
            $table->string("nama_lembaga_penyalur", 25)->nullable()->change();
            $table->string("alamat_lembaga_penyalur", 200)->nullable()->change();
            $table->string("nama_pic", 25)->nullable()->change();
            $table->string("nomor_telepone", 25)->nullable()->change();
            $table->string("jabatan", 25)->nullable()->change();
            $table->string("nama_akun_rekening", 25)->nullable()->change();
            $table->string("nama_bank", 25)->nullable()->change();
            $table->string("nomor_rekening_bank", 25)->nullable()->change();
            $table->string("kantor_cabang_bank", 25)->nullable()->change();
            $table->text("prihal")->nullable();
        });

    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('lembaga_penyaluran_pumk', function (Blueprint $table) {
            // Reverting the nullable changes (making them non-nullable again)
            $table->string("nama_lembaga_penyalur", 25)->nullable(false)->change();
            $table->string("alamat_lembaga_penyalur", 200)->nullable(false)->change();
            $table->string("nama_pic", 25)->nullable(false)->change();
            $table->string("nomor_telepone", 25)->nullable(false)->change();
            $table->string("jabatan", 25)->nullable(false)->change();
            $table->string("nama_akun_rekening", 25)->nullable(false)->change();
            $table->string("nama_bank", 25)->nullable(false)->change();
            $table->string("nomor_rekening_bank", 25)->nullable(false)->change();
            $table->string("kantor_cabang_bank", 25)->nullable(false)->change();

            // Dropping the 'prihal' column added in the up method
            $table->dropColumn('prihal');
        });
    }
}
