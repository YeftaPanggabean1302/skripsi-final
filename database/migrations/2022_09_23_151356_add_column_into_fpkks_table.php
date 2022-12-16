<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnIntoFpkksTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('fpkks', function (Blueprint $table) {
            $table->foreignId('headcount_id')->nullable()->constrained('headcounts');
            $table->string('headcount_status')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('fpkks', function (Blueprint $table) {
            $table->dropForeign(['headcount_id']);
            $table->dropColumn('headcount_id');
            $table->dropColumn('headcount_status');
        });
    }
}
