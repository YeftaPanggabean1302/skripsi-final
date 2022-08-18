<?php

namespace App\Http\Resources\MasterData\TemplateForm;

use Illuminate\Http\Resources\Json\ResourceCollection;

class BeneficiaryDocumentCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function toArray($request)
    {
        return [
            'data' => BeneficiaryDocumentResource::collection($this->collection)
        ];
    }
}
