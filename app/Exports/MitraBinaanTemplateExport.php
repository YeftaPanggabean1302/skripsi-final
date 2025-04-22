<?php

namespace App\Exports;

use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Cell\DataValidation;

class MitraBinaanTemplateExport implements FromCollection, WithHeadings, ShouldAutoSize, WithEvents
{
    /**
    * @return \Illuminate\Support\Collection
    */
    public function collection()
    {
        return new Collection([]);
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event) {

                $sheet = $event->sheet;

                // Fetch data from SektorPenyaluranModels
                $sektorPenyaluran = SektorPenyalurModels::pluck('nama_sektor_penyaluran')->toArray();

                // Validation
                $validation = $sheet->getCell('F2')->getDataValidation();
                $validation->setType(DataValidation::TYPE_LIST);
                $validation->setErrorStyle(\PhpOffice\PhpSpreadsheet\Cell\DataValidation::STYLE_STOP);
                $validation->setAllowBlank(true);
                $validation->setShowInputMessage(true);
                $validation->setShowErrorMessage(true);
                $validation->setShowDropDown(true);
                $validation->setErrorTitle('Input error');
                $validation->setError('Data tidak ada dalam list.');
                $validation->setPromptTitle('Pilih data dari list');
                $validation->setPrompt('Pilih data dari drop-down list.');
                $validation->setFormula1('"' . implode(',', $sektorPenyaluran) . '"');

                // Set only the notes row (A9) font color to red
                $sheet->getDelegate()->getStyle('I1')->getFont()->getColor()->setRGB('FF0000');
            }
        ];
    }

    public function headings(): array
    {
        return [
            'Nama Mitra Binaan',
            'NIK',
            'Alamat',
            'No. Telepon',
            'Jenis Usaha',
            'Sektor Penyaluran',
            'Jumlah Pembiayaan',
            '',
            '*Notes: Mohon tidak merubah format yang sudah disesuaikan dengan template ini.',
        ];
    }
}
