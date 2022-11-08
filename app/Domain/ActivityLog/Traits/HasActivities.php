<?php

namespace App\Domain\ActivityLog\Traits;

use App\Http\Resources\ActivityLog\ActivityLogCollection;
use App\Shareds\Paginator;

trait HasActivities
{
    /**
     * Collection activities if this resource has relation activity_logs
     *
     * @param string $relation_method
     * @return ActivityLogCollection
     */
    public function collectionActivites(string $relation_method = 'activities'): ActivityLogCollection
    {
        $paging = Paginator::paginate($this->{$relation_method}()->orderByDesc('id'));

        return (new ActivityLogCollection($paging->items))->additional(['meta' => $paging->meta]);
    }
}
