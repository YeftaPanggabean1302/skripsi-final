<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddForeignKeyToMitraBinaanPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('mitra_binaan_pumk', function (Blueprint $table) {
            // Add the foreign key column if it doesn't exist
            if (!Schema::hasColumn('mitra_binaan_pumk', 'id_mitra_binaan_details')) {
                $table->unsignedBigInteger('id_mitra_binaan_details')->nullable()->after('id_mitra_binaan');
            }

            // Add foreign key constraint
            $table->foreign('id_mitra_binaan_details')
                ->references('id_mitra_binaan_details')
                ->on('mitra_binaan_details_pumk')
                ->onDelete('cascade') // Adjust as per your requirements
                ->onUpdate('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('mitra_binaan_pumk', function (Blueprint $table) {
            // Drop the foreign key constraint
            $table->dropForeign(['id_mitra_binaan_details']);

            // Drop the column if needed
            $table->dropColumn('id_mitra_binaan_details');
        });
    }
}
