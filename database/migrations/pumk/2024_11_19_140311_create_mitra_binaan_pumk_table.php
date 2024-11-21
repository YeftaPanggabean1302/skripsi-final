<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMitraBinaanPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::dropIfExists('mitra_binaan_pumk');

        Schema::create('mitra_binaan_pumk', function (Blueprint $table) {
            $table->bigIncrements('id_mitra_binaan'); // Primary Key
            $table->unsignedBigInteger('id_lembaga_penyalur_details'); // Foreign Key to lembaga_penyalur_details
            $table->enum('status', ['active', 'inactive'])->default('active'); // Status column
            $table->timestamps(); // created_at and updated_at
            $table->softDeletes(); // deleted_at

            // Foreign key constraint
            // $table->foreign('id_lembaga_penyalur_details')
            //       ->references('id_lembaga_penyalur_details')
            //       ->on('lembaga_penyalur_details')
            //       ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mitra_binaan_pumk');
    }
}
