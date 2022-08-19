<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBeneficiariesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('beneficiaries', function (Blueprint $table) {
            $table->id();
            $table->string('company_name');
            $table->text('address');
            $table->string('pic_name1', 100);
            $table->string('pic_name2', 100)->nullable();
            $table->string('position1', 100);
            $table->string('position2', 100)->nullable();
            $table->string('bank_ref_name', 100)->nullable()->comment('Nama Akun Yayasan');
            $table->string('bank_name', 100)->nullable()->comment('Nama Bank');
            $table->string('bank_account_number', 30)->nullable()->comment('Nomor Rekening');
            $table->string('bank_branch_office')->nullable()->comment('Bank KCP/KCU');
            $table->foreignId('created_by')->constrained('users');
            $table->foreignId('updated_by')->constrained('users');
            $table->foreignId('deleted_by')->nullable()->constrained('users');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('beneficiaries');
    }
}
