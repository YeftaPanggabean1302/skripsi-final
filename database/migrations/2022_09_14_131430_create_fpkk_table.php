<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateFpkkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('fpkks', function (Blueprint $table) {
            $table->id();
            $table->string('fpkk_number', 100);
            $table->decimal('allocated_budget', 15, 2);
            $table->tinyInteger('fpkk_type')->default(1);
            $table->date('implementation_start_date');
            $table->date('implementation_end_date');
            $table->string('activity_name', 100);
            $table->text('activity_description');
            $table->string('status', 30);
            $table->foreignId('proposal_id')->constrained('proposals');
            $table->foreignId('attachment_final_id')->nullable()->constrained('attachments');
            $table->foreignId('created_by')->constrained('users');
            $table->foreignId('updated_by')->constrained('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('fpkk');
    }
}
