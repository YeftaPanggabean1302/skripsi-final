<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RemoveUnusedTableFromSprint1 extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::dropIfExists('proposal_list_lembaga_penerima_bantuan_tjsl');
        Schema::dropIfExists('proposal_list_lembaga_penyalur_bantuan_tjsl');
        Schema::dropIfExists('master_lembaga_penerima_bantuan_tjsl');
        Schema::dropIfExists('master_lembaga_penyalur_bantuan_tjsl');
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
    }
}
