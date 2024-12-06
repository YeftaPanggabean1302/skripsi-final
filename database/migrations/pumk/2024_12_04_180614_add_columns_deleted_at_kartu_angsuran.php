<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnsDeletedAtKartuAngsuran extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->unsignedBigInteger('deleted_at')->nullable()->after('deleted_by');
        });

        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->unsignedBigInteger('deleted_at')->nullable()->after('deleted_by');
        });

        Schema::table('jadwal_angsuran_pumk', function (Blueprint $table) {
            $table->unsignedBigInteger('deleted_at')->nullable()->after('deleted_by');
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
            $table->dropColumn('deleted_at');
        });
    
        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->dropColumn('deleted_at');
        });
    
        Schema::table('jadwal_angsuran_pumk', function (Blueprint $table) {
            $table->dropColumn('deleted_at');
        });
    }
}
