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
            $table->uuid('sherma_stakeholder_id')->nullable()->comment('UUID untuk menampung data dari sherma stakeholder');
            $table->string('proposer')->nullable();
            $table->string('department')->nullable();
            $table->string('scr')->nullable();
            $table->string('email1')->nullable();
            $table->string('email2')->nullable();
            $table->string('email3')->nullable();
            $table->string('email4')->nullable();
            $table->string('title')->nullable();
            $table->string('name')->nullable();
            $table->string('institution')->nullable();
            $table->string('directorate')->nullable();
            $table->text('address')->nullable();
            $table->string('scr_division')->nullable();
            $table->string('stakeholder_group')->nullable();
            $table->string('phone1')->nullable();
            $table->string('phone2')->nullable();
            $table->string('phone3')->nullable();
            $table->string('phone4')->nullable();
            $table->string('mobile')->nullable();
            $table->string('fax1')->nullable();
            $table->string('fax2')->nullable();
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
