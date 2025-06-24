<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusIdToAssessmentTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('assessment_tjsl', function (Blueprint $table) {
                $table->bigInteger('status_id')->after('memo_penyaluran_ke')->default(2);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('assessment_tjsl', function (Blueprint $table) {
              $table->string('status')->default('draft')->after('memo_penyaluran_ke');
        });
    }
}
