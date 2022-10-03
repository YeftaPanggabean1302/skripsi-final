<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHeadcountTransactionLogsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('headcount_transaction_logs', function (Blueprint $table) {
            $table->id();
            $table->float('budget_amount');
            $table->text('description');
            $table->foreignId('headcount_id')->constrained('headcounts');
            $table->foreignId('created_by')->constrained('users');
            $table->timestamp('created_at')->useCurrent();;
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('headcount_transaction_logs');
    }
}
