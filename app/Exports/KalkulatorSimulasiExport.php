<?php

namespace App\Exports;

use App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class KalkulatorSimulasiExport implements FromCollection, WithHeadings, WithStyles, ShouldAutoSize
{
    /**
    * @return \Illuminate\Support\Collection
    */

    protected $data;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function collection()
    {
        // // Extract all years (headers)
        // $years = array_column($this->data->columns, 'year');

        // // Normalize data: ensure `data` is always an array
        // $normalizedData = array_map(function ($item) {
        //     return is_array($item['data']) ? $item['data'] : json_decode($item['data'], true);
        // }, $this->data->columns);

        // // Extract unique keys (a, b, c)
        // $dataKeys = array_keys($normalizedData[0]);

        // // Build rows: each key (a, b, c) becomes a row
        // $transposedData = [];
        // foreach ($dataKeys as $key) {
        //     $row = [$key]; // Start with the key as the first column
        //     foreach ($normalizedData as $item) {
        //         $row[] = $item[$key] ?? null; // Append the value for each year, defaulting to null if missing
        //     }
        //     $transposedData[] = $row;
        // }

        $dataToExport = [];

        $ikhtisarLabels = $this->data['labels']['ikhtisar'];
        $aktivaLabels = $this->data['labels']['aktiva'];
        $kewajibanModalLabels = $this->data['labels']['kewajiban_modal'];
        $laporanLabaRugiLabels = $this->data['labels']['laporan_laba_rugi'];
        $outputLabels = $this->data['labels']['output'];
        $columns = $this->data['columns'];

        //Ikhtisar Keuangan
        array_push($dataToExport, ["IKHTISAR KEUANGAN"]);
        foreach($ikhtisarLabels as $ikhtisarLabel):
            $label = [$ikhtisarLabel['label']];
            $values = array_map(function ($item) use ($ikhtisarLabel) {
                return [!empty($item['data'][$ikhtisarLabel['value']]) ? round((float)$item['data'][$ikhtisarLabel['value']]) : "0", ($ikhtisarLabel['position'] == "back") ? $ikhtisarLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;

        //Aktiva
        array_push($dataToExport, ["AKTIVA"]);
        foreach($aktivaLabels as $aktivaLabel):
            $label = [$aktivaLabel['label']];
            $values = array_map(function ($item) use ($aktivaLabel) {
                return [!empty($item['data'][$aktivaLabel['value']]) ? (int) str_replace('.', '', $item['data'][$aktivaLabel['value']]) : "0", ($aktivaLabel['position'] == "back") ? $aktivaLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;

        //Kewajiban Modal
        array_push($dataToExport, ["KEWAJIBAN & MODAL"]);
        foreach($kewajibanModalLabels as $kewajibanModalLabel):
            $label = [$kewajibanModalLabel['label']];
            $values = array_map(function ($item) use ($kewajibanModalLabel) {
                return [!empty($item['data'][$kewajibanModalLabel['value']]) ? (int) str_replace('.', '', $item['data'][$kewajibanModalLabel['value']]) : "0", ($kewajibanModalLabel['position'] == "back") ? $kewajibanModalLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;

        //Laporan Laba Rugi
        array_push($dataToExport, ["LAPORAN LABA RUGI"]);
        foreach($laporanLabaRugiLabels as $laporanLabaRugiLabel):
            $label = [$laporanLabaRugiLabel['label']];
            $values = array_map(function ($item) use ($laporanLabaRugiLabel) {
                return [!empty($item['data'][$laporanLabaRugiLabel['value']]) ? (int) str_replace('.', '', $item['data'][$laporanLabaRugiLabel['value']]) : "0", ($laporanLabaRugiLabel['position'] == "back") ? $laporanLabaRugiLabel['unit'] : ""];
            }, $columns);
            $values = array_merge(...$values);
            $data = array_merge($label, $values);
            array_push($dataToExport, $data);
        endforeach;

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
        foreach($outputLabels as $outputLabel):
            $label = [$outputLabel['label']];
            $values = array_map(function ($item) use ($outputLabel, $outputLabelX, $outputLabelRp) {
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

        return collect($dataToExport);
    }

    public function headings(): array
    {
        // Extract the year values
        $years = array_column($this->data['columns'], 'year');

        // Insert empty strings between the years
        $header = [];
        foreach ($years as $year) {
            $header[] = $year;  // Add the year
            $header[] = "";     // Add an empty string
        }
        return array_merge([$this->data["lembaga_penyalur"]], $header);
    }

    public function styles(Worksheet $sheet)
    {
        $rowIkhtisar = 2;
        $rowAktiva = $rowIkhtisar + count($this->data['labels']['ikhtisar']) + 1;
        $rowKewajibanModal = $rowAktiva + count($this->data['labels']['aktiva']) + 1;
        $rowLaporanLabaRugi = $rowKewajibanModal + count($this->data['labels']['kewajiban_modal']) + 1;
        $rowOutput = $rowLaporanLabaRugi + count($this->data['labels']['laporan_laba_rugi']) + 1;
        return [
            // set style for header
            1 => ['font' => ['bold' => true, 'size' => 12]],
            $rowIkhtisar => ['font' => ['bold' => true, 'size' => 12]],
            $rowAktiva => ['font' => ['bold' => true, 'size' => 12]],
            $rowKewajibanModal => ['font' => ['bold' => true, 'size' => 12]],
            $rowLaporanLabaRugi => ['font' => ['bold' => true, 'size' => 12]],
            $rowOutput => ['font' => ['bold' => true, 'size' => 12]],
        ];
    }
}
