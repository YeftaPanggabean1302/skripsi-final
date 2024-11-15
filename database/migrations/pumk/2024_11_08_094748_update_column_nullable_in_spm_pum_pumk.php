<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateColumnNullableInSpmPumPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('spm_pum_pumk', function (Blueprint $table) {
            $table->string('upload_file_invoice')->nullable()->change();
            $table->string('upload_file_kwitansi')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('spm_pum_pumk', function (Blueprint $table) {
            // $table->string('upload_file_invoice')->nullable()->change();
            // $table->string('upload_file_kwitansi')->nullable()->change();
        });
    }
}
