<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterLegalReviewSubmissionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('legal_review_submissions', function(Blueprint $table) {
            $table->string('submission_number', 100)->nullable()->change();
            $table->text('description')->nullable()->change();
            $table->integer('count')->default(0)->nullable()->change();
            $table->string('status', 100)->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('legal_review_submissions', function(Blueprint $table) {
            $table->string('submission_number', 100)->nullable(false)->change();
            $table->text('description')->nullable(false)->change();
            $table->integer('count')->default(0)->nullable(false)->change();
            $table->string('status', 100)->nullable(false)->change();
        });
    }
}
