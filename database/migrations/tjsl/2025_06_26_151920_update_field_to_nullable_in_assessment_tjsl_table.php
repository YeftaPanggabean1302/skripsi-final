<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateFieldToNullableInAssessmentTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
   public function up()
{
    // First, drop the columns
    Schema::table('assessment_tjsl', function (Blueprint $table) {
        $table->dropColumn(['jumlah_bantuan_disetujui', 'termin_pencairan', 'memo_penyaluran_ke']);
    });

    // Then, add them back as nullable
    Schema::table('assessment_tjsl', function (Blueprint $table) {
        $table->bigInteger('jumlah_bantuan_disetujui')->nullable();
        $table->integer('termin_pencairan')->nullable();
        $table->bigInteger('memo_penyaluran_ke')->nullable();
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
            $table->bigInteger('jumlah_bantuan_disetujui')->default(0)->change();
            $table->integer('termin_pencairan')->default(0)->change();
            $table->bigInteger('memo_penyaluran_ke')->default(0)->change();
        });
    }
}
