<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusIdToMemoPayungTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('memo_payung_tjsl', function (Blueprint $table) {
            $table->bigInteger('status_id')->after('dokument')->default(2);
            $table->dropColumn('status');

        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('memo_payung_tjsl', function (Blueprint $table) {
            $table->dropColumn('status_id');
            $table->string('status')->default('draft')->after('dokument');
        });
    }
}
