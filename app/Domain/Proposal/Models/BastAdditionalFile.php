<?php

namespace App\Domain\Proposal\Models;

use App\Domain\Common\Models\Attachment;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class BastAdditionalFile extends Model
{
    /**
     * Custom class morph for multiple relation in one table
     *
     * @var mixed|null
     */
    protected mixed $morphClass = null;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = ['bast_id'];

    /**
     * Indicates if the model should be timestamped.
     *
     * @var bool
     */
    public $timestamps = false;

    /**
     * Get the class name for polymorphic relations.
     *
     * @return string
     */
    public function getMorphClass(): string
    {
        return $this->morphClass ?: self::class;
    }

    /**
     * Define an inverse one-to-one or many relationship.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function bast(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Bast::class);
    }

    /**
     * Define a polymorphic one-to-many relationship.
     *
     * @return MorphMany
     */
    public function attachmentRabs(): MorphMany
    {
        $this->morphClass = self::class . '.rab';

        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id');
    }

    /**
     * Define a polymorphic one-to-many relationship.
     *
     * @return MorphMany
     */
    public function attachmentAccounts(): MorphMany
    {
        $this->morphClass = self::class . '.account';

        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id');
    }

    /**
     * Define a polymorphic one-to-many relationship.
     *
     * @return MorphMany
     */
    public function attachmentReceipts(): MorphMany
    {
        $this->morphClass = self::class . '.receipt';

        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id');
    }

    /**
     * Define a polymorphic one-to-many relationship.
     *
     * @return MorphMany
     */
    public function attachmentInvoices(): MorphMany
    {
        $this->morphClass = self::class . '.invoice';

        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id');
    }
}
