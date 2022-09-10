<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateStakeholdersTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('stakeholders', function (Blueprint $table) {
            $table->id();
            $table->string('proposer', 100);
            $table->string('department', 100);
            $table->string('scr', 100)->nullable();
            $table->string('email1', 100);
            $table->string('email2', 100)->nullable();
            $table->string('email3', 100)->nullable();
            $table->string('email4', 100)->nullable();
            $table->string('title', 10);
            $table->string('name', 100);
            $table->string('institution')->nullable();
            $table->string('directorate')->nullable();
            $table->text('address');
            $table->string('scr_division', 100);
            $table->string('stakeholder_group', 100);
            $table->string('phone1', 20);
            $table->string('phone2', 20)->nullable();
            $table->string('phone3', 20)->nullable();
            $table->string('phone4', 20)->nullable();
            $table->string('mobile', 20);
            $table->string('fax1', 20);
            $table->string('fax2', 20)->nullable();
            $table->boolean('is_active')->default(true);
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
        Schema::dropIfExists('stakeholders');
    }
}
