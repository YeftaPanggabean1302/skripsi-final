<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHeadcountsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('headcounts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('fpkk_id')->constrained('fpkks');
            $table->string('headcount_load', 100);
            $table->decimal('available_budget', 18, 2);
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
        Schema::dropIfExists('headcounts');
    }
}
