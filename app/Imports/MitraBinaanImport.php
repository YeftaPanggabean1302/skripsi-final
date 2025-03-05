<?php

namespace App\Imports;

use App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels;
use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;

class MitraBinaanImport implements ToCollection
{
    /**
    * @param Collection $collection
    */
    public function collection(Collection $rows)
    {
        $items = [];

        foreach ($rows as $index => $row) {
            // Skip the header row if your Excel file has one
            if ($index === 0) {
                continue;
            }

            // Skip rows with null values in any of the columns from row[0] to row[6]
            if (is_null($row[0]) || is_null($row[1]) || is_null($row[2]) || is_null($row[3]) || is_null($row[4]) || is_null($row[5]) || is_null($row[6])) {
                continue;
            }

            $sektor_penyaluran = SektorPenyalurModels::where('nama_sektor_penyaluran', $row[5])->first();

            $items[] = [
                'nama_mitra_binaan'     => $row[0],
                'nik'                   => $row[1],
                'alamat'                => $row[2],
                'nomor_telepon'         => $row[3],
                'jenis_usaha'           => $row[4],
                'sektor_penyaluran'     => $sektor_penyaluran?->id,
                'jumlah_pembiayaan'     => $row[6],
            ];
        }

        if(empty($items)) {
            throw new \Exception("Data tidak ditemukan.");
        }

        return collect($items);
    }
}
