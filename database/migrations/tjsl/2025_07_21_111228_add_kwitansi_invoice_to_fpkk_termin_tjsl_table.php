<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddKwitansiInvoiceToFpkkTerminTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('fpkk_termin_tjsl', function (Blueprint $table) {
            $table->text('kwitansi')->nullable()->after('deleted_by');
            $table->text('invoice')->nullable()->after('kwitansi');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('fpkk_termin_tjsl', function (Blueprint $table) {
            $table->dropColumn(['kwitansi', 'invoice']);
        });
    }
}
