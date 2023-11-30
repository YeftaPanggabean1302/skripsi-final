<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterDistributionMemosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('distribution_memos', function(Blueprint $table) {
            $table->string('memo_number')->nullable()->change();
            $table->string('batch', 20)->nullable()->change();
            $table->string('year', 4)->nullable()->change();
            $table->integer('total')->nullable()->change();
            $table->decimal('commitment', 15, 0)->comment('total komitmen')->nullable()->change();
            $table->text('description')->comment('perihal')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('distribution_memos', function(Blueprint $table) {
            $table->string('memo_number')->nullable(false)->change();
            $table->string('batch', 20)->nullable(false)->change();
            $table->string('year', 4)->nullable(false)->change();
            $table->integer('total')->nullable(false)->change();
            $table->decimal('commitment', 15, 0)->comment('total komitmen')->nullable(false)->change();
            $table->text('description')->comment('perihal')->nullable(false)->change();
        });
    }
}
