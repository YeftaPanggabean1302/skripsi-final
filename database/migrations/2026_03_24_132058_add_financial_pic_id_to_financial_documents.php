<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddFinancialPicIdToFinancialDocuments extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('fpkk_tjsl', function (Blueprint $table) {
            $table->unsignedBigInteger('financial_pic_id')->nullable()->after('users_pic_id');
        });

        Schema::table('spm_pum_tjsl', function (Blueprint $table) {
            $table->unsignedBigInteger('financial_pic_id')->nullable()->after('users_pic_id');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('fpkk_tjsl', function (Blueprint $table) {
            $table->dropColumn('financial_pic_id');
        });

        Schema::table('spm_pum_tjsl', function (Blueprint $table) {
            $table->dropColumn('financial_pic_id');
        });
    }
}
