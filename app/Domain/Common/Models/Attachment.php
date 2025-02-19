<?php

namespace App\Domain\Common\Models;

use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Attachment extends Model
{
    use HasFactory;
    use HasByUser;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'module_type',
        'module_id',
        'upload_file',
        'description',
    ];
    protected $table = "attachments";

    /**
     * Define a polymorphic, inverse one-to-one or many relationship.
     *
     * @return \Illuminate\Database\Eloquent\Relations\MorphTo
     */
    public function attachmentable(): \Illuminate\Database\Eloquent\Relations\MorphTo
    {
        return $this->morphTo();
    }

    /**
     * Set the version attribute.
     *
     * @param $value
     * @return void
     */
    public function setVersionAttribute($value): void
    {
        $this->attributes['version'] = (int) $value;
    }

    /**
     * Get the version attribute.
     *
     * @return int
     */
    public function getVersionAttribute(): int
    {
        return $this->attributes['version'] ?? 0;
    }
}
