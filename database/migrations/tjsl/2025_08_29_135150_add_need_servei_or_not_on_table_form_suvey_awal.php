<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddNeedServeiOrNotOnTableFormSuveyAwal extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('form_survey_awal_tjsl', function (Blueprint $table) {
            $table->boolean('survei')->default(false);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('form_survey_awal_tjsl', function (Blueprint $table) {
            $table->dropColumn('survei');
        });
    }
}
