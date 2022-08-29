<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDistributionMemosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('distribution_memos', function (Blueprint $table) {
            $table->id();
            $table->string('memo_number');
            $table->string('batch', 20);
            $table->tinyInteger('year', false);
            $table->integer('total');
            $table->decimal('commitment', 15, 0)->comment('total komitmen');
            $table->text('description')->comment('perihal');
            $table->string('status')->comment('DRAFT | NEED APPROVAL | APPROVED | REJECTED');
            $table->foreignId('attachment_final_id')->nullable()->constrained('attachments');
            /** 
             * TODO: Uncomment and re-migrate when approvals table is ready
             * 
             * $table->foreignId('approval_id')->constrained('approvals');
            */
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
        Schema::dropIfExists('distribution_memos');
    }
}
