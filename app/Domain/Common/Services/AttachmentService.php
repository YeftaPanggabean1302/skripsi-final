<?php

namespace App\Domain\Common\Services;

use App\Domain\Common\Models\Attachment;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\RelationNotFoundException;

class AttachmentService extends BaseService
{
    public function __construct(Attachment $attachment)
    {
        parent::__construct($attachment);
    }

    public function mergeFiles(Model $model, string $path): string
    {
        if (!$model->attachment) {
            throw new RelationNotFoundException("Relasi 'attachment' tidak tersedia");
        }

        return collect(explode(',', $model->attachment->files))->merge($path)->implode(',');
    }
}
