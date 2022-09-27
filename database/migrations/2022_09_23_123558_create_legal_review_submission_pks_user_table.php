<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatelegalReviewSubmissionPksUserTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('legal_review_submission_pks_user', function (Blueprint $table) {
            $table->foreignId('legal_review_submission_id')->constrained('legal_review_submissions');
            $table->foreignId('pks_id')->constrained('pks');
            $table->foreignId('user_id')->nullable()->constrained('users');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('legal_review_submissions_pks');
    }
}
