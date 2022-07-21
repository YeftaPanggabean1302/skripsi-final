<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnsInUsersTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('username', 30)->nullable();
            $table->string('division', 100)->nullable();
            $table->boolean('is_active')->default(false);
            $table->softDeletes();
            $table->string('password')->unsigned()->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'username',
                'division',
                'is_active',
                'deleted_at',
            ]);
            $table->string('password')->nullable(false)->change();
        });
    }
}
