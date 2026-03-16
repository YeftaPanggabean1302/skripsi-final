<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class FixBeneficiaryIdForeignInUsersTable extends Migration
{
    public function up()
    {
        // Nullify existing beneficiary_id because they point to 'beneficiaries' table, 
        // and we are switching to 'lembaga_penerima_bantuan_tjsl'
        DB::table('users')->update(['beneficiary_id' => null]);

        Schema::table('users', function (Blueprint $table) {
            // Drop old foreign key if it exists
            // Since the previous migration might have partially failed or succeeded, 
            // we try to drop it safely.
            try {
                $table->dropForeign(['beneficiary_id']);
            } catch (\Exception $e) {
                // Ignore if it doesn't exist
            }
            
            // Point to the correct table for TJSL LPB Portal
            $table->foreign('beneficiary_id')->references('id')->on('lembaga_penerima_bantuan_tjsl')->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            try {
                $table->dropForeign(['beneficiary_id']);
            } catch (\Exception $e) {
            }
            $table->foreign('beneficiary_id')->references('id')->on('beneficiaries')->onDelete('set null');
        });
    }
}
