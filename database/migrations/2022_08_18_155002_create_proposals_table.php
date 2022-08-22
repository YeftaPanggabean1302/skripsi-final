<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateProposalsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('proposals', function (Blueprint $table) {
            $table->id();
            $table->string('proposal_number');
            $table->string('title');
            $table->string('type');
            $table->foreignId('sector_id')->constrained();
            // TODO: stakeholder_id di kasih null dulu krn belum ada tabel nya
            $table->unsignedBigInteger('stakeholder_id')->nullable();
            // TODO: beneficiary_id di kasih null dulu krn belum ada tabel nya
            $table->unsignedBigInteger('beneficiary_id')->nullable();
            $table->integer('number_of_beneficary');
            $table->foreignId('location_id')->constrained();
            $table->decimal('proposed_budget', 15, 0);
            $table->decimal('approved_budget', 15, 0);
            $table->text('description');
            $table->string('phase', 30)->comment('FSA | SUREVEY | ASSESMENT | AGREEMENT | UPLOAD FINAL');
            $table->boolean('is_rejected')->default(false);
            $table->boolean('need_a_survey');
            $table->boolean('is_draft')->default(false);
            $table->foreignId('created_by')->constrained('users');
            $table->foreignId('updated_by')->constrained('users');
            $table->foreignId('deleted_by')->nullable()->constrained('users');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('proposals');
    }
}
