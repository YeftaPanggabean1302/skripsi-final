<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableProgressOutstandingPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('dashboard_outstanding_pumk', function (Blueprint $table) {
            $table->id();
            $table->string("tahun_penyaluran", 10);
            $table->bigInteger("total_penyaluran");
            $table->bigInteger("outstanding");
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by");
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
        Schema::dropIfExists('dashboard_outstanding_pumk');
    }
}
