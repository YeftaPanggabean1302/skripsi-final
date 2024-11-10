<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusInLembagaPenyaluranTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penyaluran_pumk', function (Blueprint $table) {
            $table->string("status", 10)->after("kantor_cabang_bank")->default('draft');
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
            $table->dropColumn("status");
        });
    }
}
