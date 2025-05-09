<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeColumnToNullableInProposalListLembagaPenerimaBantuanTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposal_list_lembaga_penerima_bantuan_tjsl', function (Blueprint $table) {
            // Drop the index first
            $table->dropIndex(['master_lembaga_penerima_bantuan_id']);

            // Make it nullable
            $table->bigInteger('master_lembaga_penerima_bantuan_id')
                  ->unsigned()
                  ->nullable()
                  ->change();

            // Recreate the index
            $table->index('master_lembaga_penerima_bantuan_id');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('proposal_list_lembaga_penerima_bantuan_tjsl', function (Blueprint $table) {
            // Drop the index first
            $table->dropIndex(['master_lembaga_penerima_bantuan_id']);

            // Revert back to non-nullable
            $table->bigInteger('master_lembaga_penerima_bantuan_id')
                  ->unsigned()
                  ->nullable(false)
                  ->change();

            // Recreate the index
            $table->index('master_lembaga_penerima_bantuan_id');
        });
    }
}
