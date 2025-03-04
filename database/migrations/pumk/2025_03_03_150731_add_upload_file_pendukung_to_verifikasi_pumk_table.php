<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddUploadFilePendukungToVerifikasiPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('verifikasi_pumk', function (Blueprint $table) {
            $table->text("upload_file_pendukung")->after("upload_file")->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('verifikasi_pumk', function (Blueprint $table) {
            $table->dropColumn("upload_file_pendukung");
        });
    }
}
