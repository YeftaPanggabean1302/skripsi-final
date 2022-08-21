<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class DataTableRequest extends FormRequest
{
    public mixed $search;
    public mixed $sort;
    public mixed $order;
    public mixed $page;
    public mixed $per_page;

    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'search' => ['nullable', 'alpha_num'],
            'sort' => ['nullable', 'alpha'],
            'order' => ['nullable', 'in:desc,asc'],
            'page' => ['numeric'],
            'per_page' => ['numeric'],
        ];
    }
}
