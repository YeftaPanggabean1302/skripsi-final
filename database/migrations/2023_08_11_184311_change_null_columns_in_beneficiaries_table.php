<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeNullColumnsInBeneficiariesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('beneficiaries', function (Blueprint $table) {
            $table->string('company_name')->nullable()->change();
            $table->text('address')->nullable()->change();
            $table->string('pic_name1', 100)->nullable()->change();
            $table->string('position1', 100)->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('beneficiaries', function (Blueprint $table) {
            $table->string('company_name')->change();
            $table->text('address')->change();
            $table->string('pic_name1', 100)->change();
            $table->string('position1', 100)->change();
        });
    }
}
