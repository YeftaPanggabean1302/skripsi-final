<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableKartuAngsuranDetailsPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->id('id_kartu_angsuran_details');
            $table->unsignedBigInteger('id_kartu_angsuran');
            $table->integer('angsuran_ke');
            $table->integer('bulan');
            $table->decimal('pokok', 15, 2);
            $table->decimal('nilai_angsuran_per_bulan', 15, 2);
            $table->decimal('jasa_admin_porsi_BUMN', 15, 2);
            $table->decimal('jasa_admin_porsi_BAV_PMVD', 15, 2);
            $table->decimal('total_bayar_ke_SMI', 15, 2);
            $table->decimal('sisa_pokok', 15, 2);
            $table->timestamps();

            // Foreign key constraint
            $table->foreign('id_kartu_angsuran')
                  ->references('id_kartu_angsuran')
                  ->on('kartu_angsuran_pumk')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('kartu_angsuran_details_pumk');
    }
}
