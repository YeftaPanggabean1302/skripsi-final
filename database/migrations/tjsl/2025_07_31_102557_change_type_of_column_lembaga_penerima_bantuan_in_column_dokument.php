<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeTypeOfColumnLembagaPenerimaBantuanInColumnDokument extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penerima_bantuan_tjsl', function (Blueprint $table) {
            $table->text('dokument')
                ->nullable()
                ->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('lembaga_penerima_bantuan_tjsl', function (Blueprint $table) {
            $table->string('dokument')
                ->nullable()
                ->change();
        });
    }
}
