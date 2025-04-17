<?php

namespace App\Exports;

use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;

class AuditTrailExport implements FromCollection, WithHeadings, ShouldAutoSize
{
    protected $data;

    public function __construct(Collection $data)
    {
        $this->data = $data->map(function ($item) {
            return [
            'username' => $item['name'] ?? null,
            'module' => $item['module'] ?? null,
            'event' => $item['event'] ?? null,
            'url' => $item['url'] ?? null,
            'ip_address' => $item['ip_address'] ?? null,
            'created_at' => $item['formated_dates'] ?? null,
            ];
        });
    }

    /**
    * @return \Illuminate\Support\Collection
    */
    public function collection()
    {
        return $this->data;
    }

    public function headings(): array
    {
        return [
            'Username',
            'Modul',
            'Event',
            'URL',
            'IP Address',
            'Date',
        ];
    }
}
