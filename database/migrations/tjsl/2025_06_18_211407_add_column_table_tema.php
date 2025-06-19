<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnTableTema extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
         Schema::table('tema_tjsl', function (Blueprint $table) {
            // Add soft delete
            $table->softDeletes();
            $table->bigInteger('updated_by')->nullable();
            $table->bigInteger('deleted_by')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('tema_tjsl', function (Blueprint $table) {
            // Drop soft delete
            $table->dropSoftDeletes();
            $table->dropColumn('updated_by');
            $table->dropColumn('deleted_by');
        });
    }
}
