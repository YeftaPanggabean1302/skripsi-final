<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnStatusTableSettingParameter extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('settings_tjsl', function (Blueprint $table) {
            $table->foreignId('status_id')->nullable();
        });
        Schema::table('partai_tjsl', function (Blueprint $table) {
            $table->foreignId('status_id')->nullable();
        });
        Schema::table('jenis_stakeholder_tjsl', function (Blueprint $table) {
            $table->foreignId('status_id')->nullable();
        });
        Schema::table('tema_tjsl', function (Blueprint $table) {
            $table->foreignId('status_id')->nullable();
        });
        Schema::table('sdgs_tjsl', function (Blueprint $table) {
            $table->foreignId('status_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('settings_tjsl', function (Blueprint $table) {
            $table->dropColumn('status_id');
        });
        Schema::table('partai_tjsl', function (Blueprint $table) {
            $table->dropColumn('status_id');
        });
        Schema::table('jenis_stakeholder_tjsl', function (Blueprint $table) {
            $table->dropColumn('status_id');
        });
        Schema::table('tema_tjsl', function (Blueprint $table) {
            $table->dropColumn('status_id');
        });
        Schema::table('sdgs_tjsl', function (Blueprint $table) {
            $table->dropColumn('status_id');
        });
    }
}
