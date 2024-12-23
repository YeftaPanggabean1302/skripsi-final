<?php

namespace App\Exports;

use App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;

class KalkulatorSimulasiExport implements FromCollection, WithHeadings, WithStyles, ShouldAutoSize, WithEvents
{
    /**
    * @return \Illuminate\Support\Collection
    */

    protected $data;
    protected $dataToExport;

    protected $rowIkhtisar;
    protected $rowAktiva;
    protected $rowKewajibanModal;
    protected $rowLaporanLabaRugi;
    protected $rowOutput;

    protected $customRowsToBold;
    protected $customLabelValueToBold;

    public function __construct($data)
    {
        $this->data = $data;
        $this->customRowsToBold = [];
        $this->customLabelValueToBold = [
            "total_aktiva_lancar",
            "total_aktiva_tetap",
            "total_aktiva",
            "total_kewajiban_jangka_pendek",
            "total_kewajiban_jangka_panjang",
            "total_kewajiban",
            "modal_equity",
            "total_kewajiban_modal",
            "total_operating_income",
            "total_operating_expenses",
            "net_operating_income",
            "non_operating_income",
            "ebt",
            "net_income_profit",
            "rasio"
        ];
        $this->rowIkhtisar = 3;
        $this->rowAktiva = $this->rowIkhtisar + count($this->data['labels']['ikhtisar']) + 2;
        $this->rowKewajibanModal = $this->rowAktiva + count($this->data['labels']['aktiva']) + 2;
        $this->rowLaporanLabaRugi = $this->rowKewajibanModal + count($this->data['labels']['kewajiban_modal']) + 2;
        $this->rowOutput = $this->rowLaporanLabaRugi + count($this->data['labels']['laporan_laba_rugi']) + 4;
    }

    public function collection()
    {
        $dataToExport = [];

        $ikhtisarLabels = $this->data['labels']['ikhtisar'];
        $aktivaLabels = $this->data['labels']['aktiva'];
        $kewajibanModalLabels = $this->data['labels']['kewajiban_modal'];
        $laporanLabaRugiLabels = $this->data['labels']['laporan_laba_rugi'];
        $outputLabels = $this->data['labels']['output'];
        $columns = $this->data['columns'];

        //Year Row
        // Extract the year values
        $years = array_column($this->data['columns'], 'year');

        // Insert empty strings between the years
        $year_row = [""];
        foreach ($years as $year) {
            array_push($year_row, $year);
            array_push($year_row, "");
        }
        array_push($dataToExport, $year_row);

        //Ikhtisar Keuangan
        array_push($dataToExport, ["IKHTISAR KEUANGAN"]);
        foreach($ikhtisarLabels as $index => $ikhtisarLabel):
            $label = [$ikhtisarLabel['label']];
            $values = array_map(function ($item) use ($index, $ikhtisarLabel) {
                if(in_array($ikhtisarLabel['value'], $this->customLabelValueToBold)):
                    array_push($this->customRowsToBold, $this->rowIkhtisar + $index + 1);
                endif;
                return [!empty($item['data'][$ikhtisarLabel['value']]) ? round((float)$item['data'][$ikhtisarLabel['value']]) : "0", ($ikhtisarLabel['position'] == "back") ? $ikhtisarLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;
        array_push($dataToExport, [""]);

        //Aktiva
        array_push($dataToExport, ["AKTIVA"]);
        foreach($aktivaLabels as $index => $aktivaLabel):
            $label = [$aktivaLabel['label']];
            $values = array_map(function ($item) use ($index, $aktivaLabel) {
                if(in_array($aktivaLabel['value'], $this->customLabelValueToBold)):
                    array_push($this->customRowsToBold, $this->rowAktiva + $index + 1);
                endif;
                return [!empty($item['data'][$aktivaLabel['value']]) ? (int) str_replace('.', '', $item['data'][$aktivaLabel['value']]) : "0", ($aktivaLabel['position'] == "back") ? $aktivaLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;
        array_push($dataToExport, [""]);

        //Kewajiban Modal
        array_push($dataToExport, ["KEWAJIBAN & MODAL"]);
        foreach($kewajibanModalLabels as $index => $kewajibanModalLabel):
            $label = [$kewajibanModalLabel['label']];
            $values = array_map(function ($item) use ($index, $kewajibanModalLabel) {
                if(in_array($kewajibanModalLabel['value'], $this->customLabelValueToBold)):
                    array_push($this->customRowsToBold, $this->rowKewajibanModal + $index + 1);
                endif;
                return [!empty($item['data'][$kewajibanModalLabel['value']]) ? (int) str_replace('.', '', $item['data'][$kewajibanModalLabel['value']]) : "0", ($kewajibanModalLabel['position'] == "back") ? $kewajibanModalLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;
        array_push($dataToExport, [""]);

        //Laporan Laba Rugi
        array_push($dataToExport, ["LAPORAN LABA RUGI"]);
        foreach($laporanLabaRugiLabels as $index => $laporanLabaRugiLabel):
            $label = [$laporanLabaRugiLabel['label']];
            $values = array_map(function ($item) use ($index, $laporanLabaRugiLabel) {
                if(in_array($laporanLabaRugiLabel['value'], $this->customLabelValueToBold)):
                    array_push($this->customRowsToBold, $this->rowLaporanLabaRugi + $index + 1);
                endif;
                return [!empty($item['data'][$laporanLabaRugiLabel['value']]) ? (int) str_replace('.', '', $item['data'][$laporanLabaRugiLabel['value']]) : "0", ($laporanLabaRugiLabel['position'] == "back") ? $laporanLabaRugiLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;
        array_push($dataToExport, [""]);
        array_push($dataToExport, [""]);
        array_push($dataToExport, [""]);

        //Output
        //Define array for label output
        $outputLabelRp = [
            "penyusutan_dan_amortisasi",
            "ebitda_gi_depreciation_amortization",
            "rasio"
        ];
        $outputLabelX = [
            "ebitda_to_interest_coverage_ratio",
            "dscr",
            "current_ratio",
            "debt_to_equity_ration_gearing_factor",
            "debt_to_ebitda",
            "ebitda_margin",
        ];
        array_push($dataToExport, ["TABEL OUTPUT"]);
        foreach($outputLabels as $index => $outputLabel):
            $label = [$outputLabel['label']];
            $values = array_map(function ($item) use ($index, $outputLabel, $outputLabelX, $outputLabelRp) {
                if(in_array($outputLabel['value'], $this->customLabelValueToBold)):
                    array_push($this->customRowsToBold, $this->rowOutput + $index + 1);
                endif;

                if(in_array($outputLabel['value'], $outputLabelX)):
                    return [!empty($item['data'][$outputLabel['value']]) ? round((float)$item['data'][$outputLabel['value']], 1) : "0", ($outputLabel['position'] == "back") ? $outputLabel['unit'] : ""];
                elseif(in_array($outputLabel['value'], $outputLabelRp)):
                    return [!empty($item['data'][$outputLabel['value']]) ? (int) str_replace('.', '', $item['data'][$outputLabel['value']]) : "0", ($outputLabel['position'] == "back") ? $outputLabel['unit'] : ""];
                else:
                    return [!empty($item['data'][$outputLabel['value']]) ? round((float)($item['data'][$outputLabel['value']] * 100), 1) : "0", ($outputLabel['position'] == "back") ? $outputLabel['unit'] : ""];
                endif;
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;
        $this->dataToExport = collect($dataToExport);

        return $this->dataToExport;
    }

    public function headings(): array
    {
        // Extract the type values
        $types = array_column($this->data['columns'], 'type');

        // Insert empty strings between the types
        $header = [];
        foreach ($types as $type) {
            $header[] = $type;  // Add the type
            $header[] = "";     // Add an empty string
        }
        return array_merge([$this->data["lembaga_penyalur"]], $header);
    }

    public function styles(Worksheet $sheet)
    {
        $rowToBold = [
            // set style for header
            1 => ['font' => [
                'bold' => true,
                'size' => 12
                ],
              'alignment' => [
                'horizontal' => Alignment::HORIZONTAL_CENTER,
                'vertical' => Alignment::VERTICAL_CENTER,
              ],
            ],
            2 => ['font' => [
                'bold' => true,
                'size' => 12
                ],
                'alignment' => [
                    'horizontal' => Alignment::HORIZONTAL_CENTER,
                    'vertical' => Alignment::VERTICAL_CENTER,
                ],
            ],
            $this->rowIkhtisar => ['font' => ['bold' => true, 'size' => 12]],
            $this->rowAktiva => ['font' => ['bold' => true, 'size' => 12]],
            $this->rowKewajibanModal => ['font' => ['bold' => true, 'size' => 12]],
            $this->rowLaporanLabaRugi => ['font' => ['bold' => true, 'size' => 12]],
            $this->rowOutput => ['font' => ['bold' => true, 'size' => 12], 'alignment' => [
                    'horizontal' => Alignment::HORIZONTAL_CENTER,
                    'vertical' => Alignment::VERTICAL_CENTER,
                ],],
        ];

        $customRowsToBold = array();
        foreach ($this->customRowsToBold as $customRow):
            if($customRow == 74): //row of rasio
                $customRowsToBold[$customRow] = ['font' => ['bold' => true], 'alignment' => [
                    'horizontal' => Alignment::HORIZONTAL_CENTER,
                    'vertical' => Alignment::VERTICAL_CENTER,
                ],];
            else:
                $customRowsToBold[$customRow] = ['font' => ['bold' => true]];
            endif;
        endforeach;

        $styledRow = array_replace($rowToBold, $customRowsToBold);

        return $styledRow;
    }

    public function registerEvents(): array
{
    return [
        AfterSheet::class => function (AfterSheet $event) {
            $sheet = $event->sheet->getDelegate();

            $rowsToMerge = [$this->rowIkhtisar, $this->rowAktiva, $this->rowKewajibanModal, $this->rowLaporanLabaRugi, $this->rowOutput];
            $additionalRowsToMerge = [$this->rowAktiva-1, $this->rowKewajibanModal-1, $this->rowLaporanLabaRugi-1];

            $data = $this->dataToExport; // Assuming you're using a collection export

            //merge row
            $sheet->mergeCells("A1:A2"); // Merge Nama Lembaga Penyalur

            $_rowsToMerge = array_merge($rowsToMerge, $additionalRowsToMerge);
            sort($_rowsToMerge);
            foreach ($_rowsToMerge as $rowIndex):
                $currentRow = $rowIndex; // Set the row to merge (start row)
                $row = $data[0]; // Get the corresponding data row (adjust index as needed)

                $columnCount = count($row); // Count columns in the row
                $mergeStart = 'A' . $currentRow;
                $mergeEnd = chr(64 + $columnCount) . $currentRow;

                // Merge cells for the specific row
                $sheet->mergeCells("$mergeStart:$mergeEnd");
            endforeach;

            //fill row
            $startHeaderCell = 'A1';
            $endHeaderCell = chr(64 + $columnCount) . 2;
            $sheet->getStyle("$startHeaderCell:$endHeaderCell")->applyFromArray([
                'fill' => [
                    'fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID,
                    'color' => ['argb' => 'D9D9D9'],
                ],
            ]);
            foreach ($this->customRowsToBold as $customRow):
                $currentRow = $customRow; // Row to apply background color
                $row = $data[0]; // Get the corresponding data row (adjust index as needed)

                $columnCount = count($row); // Count columns in the row
                $startCell = 'A' . $currentRow;
                $endCell = chr(64 + $columnCount) . $currentRow;
                $sheet->getStyle("$startCell:$endCell")->applyFromArray([
                    'fill' => [
                        'fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID,
                        'color' => ['argb' => 'D9D9D9'],
                    ],
                ]);
            endforeach;
            foreach ($rowsToMerge as $rowIndex):
                $currentRow = $rowIndex;
                $row = $data[0];

                $columnCount = count($row);
                $startCell = 'A' . $currentRow;
                $endCell = chr(64 + $columnCount) . $currentRow;

                $sheet->getStyle("$startCell:$endCell")->applyFromArray([
                    'fill' => [
                        'fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID,
                        'color' => ['argb' => 'A6A6A6'],
                    ],
                ]);
            endforeach;

            //add border
            $startCell = 'A1';
            $endCell = chr(64 + count($data[0])) . ($this->rowOutput-4); // row output minus 4 to get the end row of table
            $sheet->getStyle("$startCell:$endCell")->applyFromArray(
                [
                    'borders' => [
                        'allBorders' => [ // This ensures borders for all sides of each cell
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['argb' => '000000'], // Black border color
                            ],
                        ],
                ]
            );

            $startOutputCell = 'A'.$this->rowOutput;
            $endOutputCell = chr(64 + count($data[0])) . (count($this->dataToExport) + 1);
            $sheet->getStyle("$startOutputCell:$endOutputCell")->applyFromArray(
                [
                    'borders' => [
                        'allBorders' => [ // This ensures borders for all sides of each cell
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['argb' => '000000'], // Black border color
                            ],
                        ],
                ]
            );
        },
    ];
}
}
