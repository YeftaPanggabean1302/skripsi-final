<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title></title>

    <style>
        @page { size: 30cm 50cm portrait; }

        table {
            font-family: arial, sans-serif;
            border-collapse: collapse;
            width: 100%;
        }
        
        td, th {
            border: 1px solid #dddddd;
            text-align: left;
            padding: 8px;
        }
        
        tr:nth-child(even) {
            background-color: #00BFFF;
        }

        .page-break {
            page-break-after: always;
        }
    </style>
</head>
<body>
    <h1 style="text-align: center">Report Sector</h1>
    <div style="display: flex; justify-items: center; align-items: center; justify-content: center; gap: 4rem">
        <h2>Pada Tahun: {{ $data['year'] == 0 ? "-" : $data['year'] }}</h2>
        <h2>
            Periode: {{ $data['periode'] }}
            @if ($data['periode'] == 1)
                (Januari - Maret)                
            @else
                @if ($data['periode'] == 2)
                    (April - Juni)
                @else
                    @if ($data['periode'] == 3)
                        (Juli - September)
                    @else
                        @if ($data['periode'] == 4)
                            (Oktober - Desember)
                        @else
                            (Januari - Desember)
                        @endif
                    @endif
                @endif
            @endif
        </h2>
        <h2>
            Sub Periode: {{ $data['periode'] }}
        </h2>
    </div>
    {{-- // TODO: Uncomment jika diperlukan --}}
    {{-- <ol>
        @foreach ($data['Sector'] as $item)
        <li style="margin-top: 2rem">Sector {{ $item['name'] }}</li>
        <table >
            <tr>
                <th>No</th>
                <th>Proposals</th>
                <th>Memo</th>
                <th>Pks</th>
                <th>Fpkk</th>
                <th>Bast</th>
                <th>Spm</th>
            </tr>
            @foreach ($item['proposals'] as $proposal)
                <tr>
                    <td>{{ $proposal['id'] }}</td>
                    <td>{{ $proposal['title'] }}</td>
                    <td>
                        <ul style="list-style-type: none; padding: 0; margin: 0;">
                            @if (count($proposal['proposal_memo']) == 0)
                            <li> - </li>
                            @endif
                            @foreach ($proposal['proposal_memo'] as $memo)
                                <li style="padding-bottom: 1rem">{{ $memo['distribution_memo']['description'] }}</li>
                                @endforeach
                            </ul>
                        </td>
                        <td>
                            <ul style="list-style-type: none; padding: 0; margin: 0;">
                                @if (count($proposal['pks']) == 0)
                                <li> - </li>
                                @endif
                                @foreach ($proposal['pks'] as $pks)
                                <li style="padding-bottom: 1rem">{{ $pks['description'] }}</li>
                            @endforeach
                        </ul>
                    </td>
                    <td>{{ $proposal['fpkk'] ?? "-" }}</td>
                    <td>{{ $proposal['bast'] ?? "-" }}</td>
                    <td>{{ $proposal['spm'] ?? "-" }}</td>
                </tr>                
            @endforeach
        </table>
        @endforeach
    </ol>

    <div class="page-break"></div> --}}

    <h1 style="text-align: center">Report Sector Proposal</h1>
    <table>
        <tr>
            <th>No</th>
            <th>Sector</th>
            <th>FSA</th>
            <th>Survey</th>
            <th>Assessment</th>
            <th>Memo Penyaluran</th>
            <th>FPKK</th>
            <th>PKS & Legal Review</th>
            <th>BAST</th>
            <th>SPM/PUM</th>
            <th>Pemantauan / avg %</th>
        </tr>
        @foreach ($data['data']['sectors'] as $item)
            <tr>
                <td>{{ $item['id'] }}</td>
                <td>{{ $item['name'] }}</td>
                <td>{{ $item['index']['FSA'] }}</td>
                <td>{{ $item['index']['SURVEY'] }}</td>
                <td>{{ $item['index']['ASSESSMENT'] }}</td>
                <td>{{ $item['index']['MEMO'] }}</td>
                <td>{{ $item['index']['FPKK'] }}</td>
                <td>{{ $item['index']['PKS'] }}</td>
                <td>{{ $item['index']['BAST'] }}</td>
                <td>{{ $item['index']['SPM'] }}</td>
                <td>{{ $item['index']['pemantauan'] }}</td>
            </tr>
        @endforeach
    </table>

    <div class="page-break"></div>

    <h1 style="text-align: center">Report Sector Alokasi - Realisasi</h1>
    <table>
        <tr>
            <th>No</th>
            <th>Sector</th>
            <th>Alokasi</th>
            <th>% Alokasi</th>
            <th>Komitmen</th>
            <th>% Komitmen</th>
            <th>Realisasi</th>
            <th>% Realisasi</th>
        </tr>
        @foreach ($data['data']['sectors'] as $item)
            <tr>
                <td>{{ $item['id'] }}</td>
                <td>{{ $item['name'] }}</td>
                <td>{{ $item['recap']['allocation'] }}</td>
                <td>{{ $item['recap']['allocation_percentage'] }}</td>
                <td>{{ $item['recap']['commitment'] }}</td>
                <td>{{ $item['recap']['commitment_percentage'] }}</td>
                <td>{{ $item['recap']['realization'] }}</td>
                <td>{{ $item['recap']['realization_percentage'] }}</td>
            </tr>
        @endforeach
    </table>
    
    <div class="page-break"></div>

    {{-- //TODO: Need to Fix --}}

    {{-- <h1 style="text-align: center">Report Anggaran Sector</h1>
    <table>
        <tr>
            <th>No</th>
            <th>Sector</th>
            <th>Tahap 1</th>
            <th>Tahap 2</th>
            <th>Tahap 3</th>
        </tr>
        @foreach ($data['data']['sectors'] as $item)
            <tr>
                <td>{{ $item['id'] }}</td>
                <td>{{ $item['name'] }}</td>
                <td>
                    <ul style="list-style-type: none; padding: 0; margin: 0;">
                        <li>Komitmen = {{ $item['budget']['batch_1']['commitment'] }}</li>
                        <li>Realisasi = {{ $item['budget']['batch_1']['realization'] }}</li>
                    </ul>
                </td>
                <td>
                    <ul style="list-style-type: none; padding: 0; margin: 0;">
                        <li>Komitmen = {{ $item['budget']['batch_2']['commitment'] }}</li>
                        <li>Realisasi = {{ $item['budget']['batch_2']['realization'] }}</li>
                    </ul>
                </td>
                <td>
                    <ul style="list-style-type: none; padding: 0; margin: 0;">
                        <li>Komitmen = {{ $item['budget']['batch_3']['commitment'] }}</li>
                        <li>Realisasi = {{ $item['budget']['batch_3']['realization'] }}</li>
                    </ul>
                </td>
            </tr>
        @endforeach
    </table> --}}

    {{-- <table style="margin-top: 1rem">
        <tr>
            <th>Komitmen Tahap 1</th>
            <th>% Komitmen Tahap 1</th>
            <th>Realisasi Tahap 1</th>
            <th>% Realisasi Tahap 1</th>
        </tr>
        <tr>
            <td>{{ $data['data']['total']['total_per_sector'][0]['commitment'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][0]['commitment_percentage'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][0]['realization'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][0]['realization_percentage'] }}</td>
        </tr>
    </table>
    <table style="margin-top: 1rem">
        <tr>
            <th>Komitmen Tahap 2</th>
            <th>% Komitmen Tahap 2</th>
            <th>Realisasi Tahap 2</th>
            <th>% Realisasi Tahap 2</th>
        </tr>
        <tr>
            <td>{{ $data['data']['total']['total_per_sector'][1]['commitment'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][1]['commitment_percentage'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][1]['realization'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][1]['realization_percentage'] }}</td>
        </tr>
    </table>
    <table style="margin-top: 1rem">
        <tr>
            <th>Komitmen Tahap 3</th>
            <th>% Komitmen Tahap 3</th>
            <th>Realisasi Tahap 3</th>
            <th>% Realisasi Tahap 3</th>
        </tr>
        <tr>
            <td>{{ $data['data']['total']['total_per_sector'][2]['commitment'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][2]['commitment_percentage'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][2]['realization'] }}</td>
            <td>{{ $data['data']['total']['total_per_sector'][2]['realization_percentage'] }}</td>
        </tr>
    </table>
    <table style="margin-top: 1rem">
        <tr>
            <th>Total Komitmen</th>
            <th>% Total Komitmen</th>
            <th>Total Realisasi</th>
            <th>% Total Realisasi</th>
        </tr>
        <tr>
            <td>{{ $data['data']['total']['commitment_total'] }}</td>
            <td>{{ $data['data']['total']['commitment_total'] ? 100 : 0 }}</td>
            <td>{{ $data['data']['total']['realization_total'] }}</td>
            <td>{{ $data['data']['total']['realization_total'] ? 100 : 0 }}</td>
        </tr>
    </table> --}}
</body>
</html>