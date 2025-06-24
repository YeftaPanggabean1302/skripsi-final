<?php

use Doctrine\DBAL\Schema\Table;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateSdgsColumnInAssessmentTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('assessment_tjsl', function (Blueprint $table) {
            $table->dropColumn('sdgs');
            $table->foreignId('sdgs_id')->nullable()->after('termin_pencairan');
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
            $table->dropColumn('sdgs_id');
            $table->text('sdgs')->nullable()->after('termin_pencairan');
        });
    }
}
