<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnsToKartuAndJadwalAngsuranPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->decimal('bunga', 15, 2)->nullable()->after('bulan'); // Replace 'bulan' with the actual column name
            $table->unsignedBigInteger('created_by')->nullable()->after('bunga');
            $table->unsignedBigInteger('updated_by')->nullable()->after('created_by');
            $table->unsignedBigInteger('deleted_by')->nullable()->after('updated_by');
        });

        Schema::table('jadwal_angsuran_pumk', function (Blueprint $table) {
            $table->decimal('bunga', 15, 2)->nullable()->after('bulan'); // Replace 'some_column' with the actual column name
            $table->unsignedBigInteger('created_by')->nullable()->after('bunga');
            $table->unsignedBigInteger('updated_by')->nullable()->after('created_by');
            $table->unsignedBigInteger('deleted_by')->nullable()->after('updated_by');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->dropColumn(['bunga', 'created_by', 'updated_by', 'deleted_by']);
        });

        Schema::table('jadwal_angsuran_pumk', function (Blueprint $table) {
            $table->dropColumn(['bunga', 'created_by', 'updated_by', 'deleted_by']);
        });
    }
}
