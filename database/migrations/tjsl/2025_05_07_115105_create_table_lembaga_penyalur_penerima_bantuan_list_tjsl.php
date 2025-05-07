<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableLembagaPenyalurPenerimaBantuanListTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('lembaga_penyalur_penerima_bantuan_list_tjsl', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('proposal_id')->unsigned()->index();
            $table->bigInteger('master_lembaga_penyalur_bantuan_id')->unsigned()->index();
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
        Schema::dropIfExists('lembaga_penyalur_penerima_bantuan_list_tjsl');
    }
}
