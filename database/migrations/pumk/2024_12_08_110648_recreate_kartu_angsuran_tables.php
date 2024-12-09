<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RecreateKartuAngsuranTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::dropIfExists("jadwal_angsuran_pumk");
        Schema::dropIfExists("kartu_angsuran_details_pumk");
        Schema::dropIfExists("kartu_angsuran_pumk");

        Schema::create('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_lembaga_penyaluran_details_pumk');
            $table->string("tahun", 20)->nullable(true);
            $table->string('suku_bunga', 20)->nullable(true);
            $table->integer('jangka_waktu_pembayaran')->nullable(true);
            $table->string('angsuran', 20)->nullable(true);
            $table->string('status')->default('active');
            $table->bigInteger('total_bayar_ke_SMI')->default(0)->nullable(true);
            $table->integer('grace_periode');
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_kartu_angsuran');
            $table->integer('angsuran_ke')->nullable(true);
            $table->integer('bulan')->default(0)->nullable(true);
            $table->string('bunga', 20)->default(0)->nullable(true);
            $table->bigInteger('pokok')->default(0)->nullable(true);
            $table->bigInteger('nilai_angsuran_per_bulan')->default(0)->nullable(true);
            $table->bigInteger('jasa_admin_porsi_BUMN')->default(0)->nullable(true);
            $table->bigInteger('jasa_admin_porsi_BAV_PMVD')->default(0)->nullable(true);
            $table->bigInteger('total_bayar_ke_SMI')->default(0)->nullable(true);
            $table->bigInteger('sisa_pokok')->default(0)->nullable(true);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('jadwal_angsuran_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_kartu_angsuran');
            $table->integer('angsuran_ke')->nullable(true);
            $table->integer('bulan')->default(0)->nullable(true);
            $table->string('bunga', 20)->default(0)->nullable(true);
            $table->string('pokok', 20)->default(0)->nullable(true);
            $table->bigInteger('nilai_angsuran_per_bulan')->nullable(true);
            $table->bigInteger('jasa_admin_porsi_BUMN')->nullable(true);
            $table->bigInteger('jasa_admin_porsi_BAV_PMVD')->nullable(true);
            $table->bigInteger('total_bayar_ke_SMI')->default(0)->nullable(true);
            $table->bigInteger('sisa_pokok')->nullable(true);
            $table->date('jatuh_tempo');
            $table->string('upload_bukti_bayar')->nullable();
            $table->string('status')->default('pending');
            $table->date('tanggal_bayar')->nullable();
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable();
            $table->timestamps();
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
        Schema::dropIfExists("jadwal_angsuran_pumk");
        Schema::dropIfExists("kartu_angsuran_details_pumk");
        Schema::dropIfExists("kartu_angsuran_pumk");

        Schema::create('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_lembaga_penyaluran_details_pumk');
            $table->string("tahun", 20);
            $table->string('suku_bunga', 20);
            $table->integer('jangka_waktu_pembayaran');
            $table->string('angsuran', 20);
            $table->string('status')->default('active');
            $table->bigInteger('total_bayar_ke_SMI')->default(0);
            $table->integer('grace_periode');
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_kartu_angsuran');
            $table->integer('angsuran_ke');
            $table->integer('bulan')->default(0);
            $table->string('bunga', 20)->default(0);
            $table->bigInteger('pokok')->default(0);
            $table->bigInteger('nilai_angsuran_per_bulan')->default(0);
            $table->bigInteger('jasa_admin_porsi_BUMN')->default(0);
            $table->bigInteger('jasa_admin_porsi_BAV_PMVD')->default(0);
            $table->bigInteger('total_bayar_ke_SMI')->default(0);
            $table->bigInteger('sisa_pokok')->default(0);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('jadwal_angsuran_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_kartu_angsuran');
            $table->integer('angsuran_ke');
            $table->integer('bulan')->default(0);
            $table->string('bunga', 20)->default(0);
            $table->string('pokok', 20)->default(0);
            $table->bigInteger('nilai_angsuran_per_bulan');
            $table->bigInteger('jasa_admin_porsi_BUMN');
            $table->bigInteger('jasa_admin_porsi_BAV_PMVD');
            $table->bigInteger('total_bayar_ke_SMI')->default(0);
            $table->bigInteger('sisa_pokok');
            $table->date('jatuh_tempo');
            $table->string('upload_bukti_bayar')->nullable();
            $table->string('status')->default('pending');
            $table->date('tanggal_bayar')->nullable();
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }
}
