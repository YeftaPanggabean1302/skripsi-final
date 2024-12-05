<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class MadeAllTablesMasterDataNullable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('assessment_pumk', function (Blueprint $table) {
            $table->string("nama_file_assessment", 50)->nullable()->change();
            $table->date("tanggal_assessment")->nullable()->change();
            $table->string("tahun_penyaluran", 10)->nullable()->change();
            $table->string("sektor_bantuan", 10)->nullable()->change();
            $table->bigInteger("jumlah_anggaran")->nullable()->change();
            $table->string("jumlah_mitra_binaan", 50)->nullable()->change();
            $table->text("upload_file")->nullable()->change();;
            $table->softDeletes();
        });

        Schema::table('memo_penyaluran_pumk', function (Blueprint $table) {
            $table->string("nama_file_memo", 50)->nullable()->change();
            $table->string("nomor_memo", 50)->nullable()->change();
            $table->text("perihal")->nullable()->change();
            $table->date("tanggal_memo")->nullable()->change();
            $table->text("upload_file")->nullable()->change();
            $table->softDeletes();
        });

        Schema::table('perjanjian_kerjasama_pumk', function (Blueprint $table) {
            $table->string("nama_file_pks", 50)->nullable()->change();
            $table->string("nomor_pks", 50)->nullable()->change();
            $table->string("nama_pks", 50)->nullable()->change();
            $table->date("tanggal_pks")->nullable()->change();
            $table->string("nama_pihak_kedua", 50)->nullable()->change();
        });

        Schema::table('verifikasi_pumk', function (Blueprint $table) {
            $table->string("nama_file_verifikasi", 50)->nullable()->change();
            $table->string("nomor_perjanjian", 50)->nullable()->change();
            $table->date("tanggal_verifikasi")->nullable()->change();
            $table->text("upload_file")->nullable()->change();
            $table->softDeletes();
        });

        Schema::table('fpkk_pumk', function (Blueprint $table) {
            $table->string("nama_file_fpkk", 50)->nullable()->change();
            $table->string("nomor_fpkk", 50)->nullable()->change();
            $table->string("nama_kegiatan", 50)->nullable()->change();
            $table->text("upload_file")->nullable()->change();
            $table->softDeletes();
        });

        Schema::table('spm_pum_pumk', function (Blueprint $table) {
            $table->text("upload_file_invoice")->nullable()->change();
            $table->text("upload_file_kwitansi")->nullable()->change();
            $table->softDeletes();
        });

        Schema::table('bast_pumk', function (Blueprint $table) {
            $table->string("nama_file_bast", 50)->nullable()->change();
            $table->string("pihak_pertama", 50)->nullable()->change();
            $table->string("pihak_kedua", 50)->nullable()->change();
            $table->bigInteger("jumlah_anggaran_pumk")->nullable()->change();
            $table->text("upload_file")->nullable()->change();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('assessment_pumk', function (Blueprint $table) {
            $table->string("nama_file_assessment", 50)->nullable(false)->change();
            $table->date("tanggal_assessment")->nullable(false)->change();
            $table->string("tahun_penyaluran", 10)->nullable(false)->change();
            $table->string("sektor_bantuan", 10)->nullable(false)->change();
            $table->bigInteger("jumlah_anggaran")->nullable(false)->change();
            $table->string("jumlah_mitra_binaan", 50)->nullable(false)->change();
            $table->text("upload_file")->nullable(false)->change();
            $table->dropSoftDeletes();
        });

        Schema::table('memo_penyaluran_pumk', function (Blueprint $table) {
            $table->string("nama_file_memo", 50)->nullable(false)->change();
            $table->string("nomor_memo", 50)->nullable(false)->change();
            $table->text("perihal")->nullable(false)->change();
            $table->date("tanggal_memo")->nullable(false)->change();
            $table->text("upload_file")->nullable(false)->change();
            $table->dropSoftDeletes();
        });

        Schema::table('perjanjian_kerjasama_pumk', function (Blueprint $table) {
            $table->string("nama_file_pks", 50)->nullable(false)->change();
            $table->string("nomor_pks", 50)->nullable(false)->change();
            $table->string("nama_pks", 50)->nullable(false)->change();
            $table->date("tanggal_pks")->nullable(false)->change();
            $table->string("nama_pihak_kedua", 50)->nullable(false)->change();
            $table->text("upload_file")->nullable(false)->change();
            $table->dropSoftDeletes();
        });

        Schema::table('verifikasi_pumk', function (Blueprint $table) {
            $table->string("nama_file_verifikasi", 50)->nullable(false)->change();
            $table->string("nomor_perjanjian", 50)->nullable(false)->change();
            $table->date("tanggal_verifikasi")->nullable(false)->change();
            $table->text("upload_file")->nullable(false)->change();
            $table->dropSoftDeletes();
        });

        Schema::table('fpkk_pumk', function (Blueprint $table) {
            $table->string("nama_file_fpkk", 50)->nullable(false)->change();
            $table->string("nomor_fpkk", 50)->nullable(false)->change();
            $table->string("nama_kegiatan", 50)->nullable(false)->change();
            $table->text("upload_file")->nullable(false)->change();
            $table->dropSoftDeletes();
        });

        Schema::table('spm_pum_pumk', function (Blueprint $table) {
            $table->text("upload_file_invoice")->nullable(false)->change();
            $table->text("upload_file_kwitansi")->nullable(false)->change();
            $table->dropSoftDeletes();
        });

        Schema::table('bast_pumk', function (Blueprint $table) {
            $table->string("nama_file_bast", 50)->nullable(false)->change();
            $table->string("pihak_pertama", 50)->nullable(false)->change();
            $table->string("pihak_kedua", 50)->nullable(false)->change();
            $table->bigInteger("jumlah_anggaran_pumk")->nullable(false)->change();
            $table->text("upload_file")->nullable(false)->change();
            $table->dropSoftDeletes();
        });
    }
}
