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
}
