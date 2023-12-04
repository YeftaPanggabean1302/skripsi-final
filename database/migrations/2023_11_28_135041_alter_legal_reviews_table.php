<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterLegalReviewsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('legal_reviews', function(Blueprint $table) {
            $table->string('legal_review_number', 100)->nullable()->change();
            $table->bigInteger('legal_review_submission_id')->nullable()->change();
            $table->bigInteger('pks_id')->nullable()->change();
            $table->string('status', 100)->nullable()->change();
            $table->text('description')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('legal_reviews', function(Blueprint $table) {
            $table->string('legal_review_number', 100)->nullable(false)->change();
            $table->bigInteger('legal_review_submission_id')->nullable(false)->change();
            $table->bigInteger('pks_id')->nullable(false)->change();
            $table->string('status', 100)->nullable(false)->change();
            $table->text('description')->nullable(false)->change();
        });
    }
}
