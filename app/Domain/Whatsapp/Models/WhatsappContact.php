<?php

namespace App\Domain\Whatsapp\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsappContact extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'whatsapp_number_input',
        'whatsapp_number_valid',
        'whatsapp_status',
    ];
}
