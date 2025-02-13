<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ModifyCovenantPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('covenants_pumk', function (Blueprint $table) {
            $table->foreignId('sektor_penyaluran_pumk_id')->nullable()->change();
            $table->foreignId('pks_id')->nullable()->change();
            $table->string('pasal')->nullable()->change();
            $table->string('periode')->nullable()->change();
            $table->string('nama_dokumen')->nullable()->change();

            $table->renameColumn('pks_id', 'perjanjian_kerjasama_pumk_id');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('covenants_pumk', function (Blueprint $table) {
            $table->renameColumn('perjanjian_kerjasama_pumk_id', 'pks_id');
        });
    }
}
