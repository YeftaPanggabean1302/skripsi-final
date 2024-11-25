<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableKartuAngsuranPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->id('id_kartu_angsuran');
            $table->unsignedBigInteger('id_lembaga_penyalur_details');
            $table->decimal('suku_bunga', 5, 2);
            $table->integer('jangka_waktu_pembayaran');
            $table->decimal('angsuran', 15, 2);
            $table->string('status')->default('active');
            $table->timestamps();

            // Foreign key constraint
            $table->foreign('id_lembaga_penyalur_details')
            ->references('id') // Reference the primary key of the table
            ->on('lembaga_penyaluran_details_pumk') // Correct table name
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
        Schema::dropIfExists('kartu_angsuran_pumk');
    }
}
