<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableProposalListLembagaPenerimaBantuan extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('proposal_list_lembaga_penerima_bantuan_tjsl', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('proposal_id')->unsigned()->index();
            $table->string('nama');
            $table->bigInteger('master_lembaga_penerima_bantuan_id')->unsigned()->index();
            $table->timestamps();
            $table->softDeletes();
            $table->bigInteger('created_by')->nullable();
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
        Schema::dropIfExists('proposal_list_lembaga_penerima_bantuan_tjsl');
    }
}
