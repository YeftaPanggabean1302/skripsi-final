<?php

namespace App\Domain\Whatsapp\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WhatsappMessage extends Model
{
    use HasFactory;

    protected $fillable = [
        'whatsapp_auth_id',
        'whatsapp_contact_id',
        'whatsapp_message_id',
    ];

    public function whatsappAuth()
    {
        return $this->belongsTo(WhatsappAuth::class);
    }

    public function whatsappContact()
    {
        return $this->belongsTo(WhatsappContact::class);
    }
}
