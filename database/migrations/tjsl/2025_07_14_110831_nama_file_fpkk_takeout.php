<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class NamaFileFpkkTakeout extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('fpkk_tjsl', function (Blueprint $table) {
            // Remove the 'nama_file' column if it exists
            if (Schema::hasColumn('fpkk_tjsl', 'nama_file')) {
                $table->dropColumn('nama_file');
            }
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('fpkk_tjsl', function (Blueprint $table) {
            // Add the 'nama_file' column back if it was removed
            if (!Schema::hasColumn('fpkk_tjsl', 'nama_file')) {
                $table->string('nama_file')->nullable();
            }
        });
    }
}
