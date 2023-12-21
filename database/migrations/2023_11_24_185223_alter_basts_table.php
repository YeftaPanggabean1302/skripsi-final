<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterBastsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('basts', function(Blueprint $table) {
            $table->string('bast_number')->nullable()->change();
            $table->string('company_name')->nullable()->change();
            $table->string('secondary_party')->nullable()->change();
            $table->string('status')->nullable()->change();
            $table->bigInteger('proposal_id')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('basts', function(Blueprint $table) {
            $table->string('bast_number')->nullable(false)->change();
            $table->string('company_name')->nullable(false)->change();
            $table->string('secondary_party')->nullable(false)->change();
            $table->string('status')->nullable(false)->change();
            $table->bigInteger('proposal_id')->nullable(false)->change();
        });
    }
}
