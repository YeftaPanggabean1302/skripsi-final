<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusColumnToBastPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('bast_pumk', function (Blueprint $table) {
            $table->string('status', 20)->after('pihak_kedua')->default("draft"); // Replace 'existing_column' with the column after which 'status' should be added
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('bast_pumk', function (Blueprint $table) {
            $table->dropColumn('status');
        });
    }
}
