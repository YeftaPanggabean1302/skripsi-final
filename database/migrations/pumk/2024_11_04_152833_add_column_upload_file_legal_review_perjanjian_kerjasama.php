<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnUploadFileLegalReviewPerjanjianKerjasama extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("perjanjian_kerjasama_pumk", function (Blueprint $table) {
            $table->text("upload_file_legal_review")->nullable();
            $table->text("upload_file_pks")->nullable();
            $table->softDeletes();
            $table->dropColumn("upload_file");
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("perjanjian_kerjasama_pumk", function (Blueprint $table) {
            $table->dropColumn("upload_file_legal_review")->nullable();
            $table->dropColumn("upload_file_pks")->nullable();
            $table->text("upload_file")->nullable();
            $table->dropColumn("deleted_at");
        });
    }
}
