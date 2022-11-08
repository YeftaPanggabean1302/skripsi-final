<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title></title>

    <style>

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
        }

        table {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            color: rgba(0, 0, 0, 0.85);
            font-variant: tabular-nums;
            line-height: 1.5715;
            list-style: none;
            font-feature-settings: 'tnum';
            position: relative;
            font-size: 14px;
            background: #fff;
            border-radius: 6px;
            width: 100%;
            text-align: left;
            border-radius: 6px 6px 0 0;
            border-collapse: separate;
            border-spacing: 0;
            display: table;
            border: 1px solid #e7e8f2;
        }

        thead > tr > th,
        tbody > tr > td,
        tfoot > tr > th,
        tfoot > tr > td {
            position: relative;
            padding: 1rem;
            overflow-wrap: break-word;
        }

        thead > tr > th {
            position: relative;
            color: rgba(0, 0, 0, 0.85);
            text-align: left;
            background: #FAFAFE;
            border-bottom: 1px solid #f0f0f0;
        }

        thead > tr > th[colspan]:not([colspan='1']) {
            text-align: center;
        }

        tbody > tr > td {
            border-bottom: 1px solid #f0f0f0;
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

    <h1 style="text-align: center">Laporan Tahapan Berdasarkan Sektor</h1>
    <table>
        <thead>
            <tr>
                <th>No</th>
                <th>Sektor</th>
                <th>FSA</th>
                <th>Survey</th>
                <th>Assessment</th>
                <th>Tolak</th>
                <th>Memo Penyaluran</th>
                <th>FPKK</th>
                <th>PKS & Legal Review</th>
                <th>BAST</th>
                <th>SPM/PUM</th>
                <th>Pemantauan / avg %</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($data['data']['sectors'] as $item)
            <tr>
                <td>{{ $loop->index + 1 }}</td>
                <td>{{ $item['name'] }}</td>
                <td>{{ $item['index']['FSA'] }}</td>
                <td>{{ $item['index']['SURVEY'] }}</td>
                <!-- TODO adjust reject field name -->
                <td>{{ $item['index']['REJECT'] }}</td>
                <td>{{ $item['index']['ASSESSMENT'] }}</td>
                <td>{{ $item['index']['MEMO'] }}</td>
                <td>{{ $item['index']['FPKK'] }}</td>
                <td>{{ $item['index']['PKS'] }}</td>
                <td>{{ $item['index']['BAST'] }}</td>
                <td>{{ $item['index']['SPM'] }}</td>
                <td>
                    {{ $item['index']['pemantauan'] }} / 
                    @if (substr(number_format($item['index']['pemantauan_percentage'], 2), -2) == '00')
                        {{ $item['index']['pemantauan_percentage'] }}
                    @else
                        {{ number_format($item['index']['pemantauan_percentage'], 2) }}
                    @endif
                    %
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <div class="page-break"></div>

    <h1 style="text-align: center">Laporan Alokasi - Komitmen - Realisasi Berdasarkan Sektor</h1>
    <table>
        <thead>
            <tr>
                <th>No</th>
                <th>Sektor</th>
                <th>Alokasi (Rp)</th>
                <th>% Alokasi</th>
                <th>Komitmen (Rp)</th>
                <th>% Komitmen</th>
                <th>Realisasi (Rp)</th>
                <th>% Realisasi</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($data['data']['sectors'] as $item)
            <tr>
                <td>{{ $loop->index + 1 }}</td>
                <td>{{ $item['name'] }}</td>
                <td>{{ number_format($item['recap']['allocation'], 0, ',', '.') }}</td>
                <td>
                    @if (substr(number_format($item['recap']['allocation_percentage'], 2), -2) == '00')
                        {{ $item['recap']['allocation_percentage'] }}
                    @else
                        {{ number_format($item['recap']['allocation_percentage'], 2) }}
                    @endif
                    %
                </td>
                <td>{{ number_format($item['recap']['commitment'], 0, ',', '.') }}</td>
                <td>
                    @if (substr(number_format($item['recap']['commitment_percentage'], 2), -2) == '00')
                        {{ $item['recap']['commitment_percentage'] }}
                    @else
                        {{ number_format($item['recap']['commitment_percentage'], 2) }}
                    @endif
                    %
                </td>
                <td>{{ number_format($item['recap']['realization'], 0, ',', '.') }}</td>
                <td>
                    @if (substr(number_format($item['recap']['realization_percentage'], 2), -2) == '00')
                        {{ $item['recap']['realization_percentage'] }}
                    @else
                        {{ number_format($item['recap']['realization_percentage'], 2) }}
                    @endif
                    %
                </td>
            </tr>
        @endforeach
        </tbody>
    </table>
    
    <div class="page-break"></div>

    <h1 style="text-align: center">Laporan Anggaran Berdasarkan Sektor</h1>
    <table>
        <thead>
            <tr>
                <th colspan="3"></th>
                <th colspan="34" style="text-align: center">Sektor</th>
            </tr>
            <tr>
                <th>No</th>
                <th colspan="2">Tahapan</th>
                @foreach ($data['data']['sectors'] as $item)
                    <th style="text-align: center">{{ $item['name'] }}</th>
                @endforeach
            </tr>
        </thead>

        <tbody>
            @foreach ($data['data']['total']['total_per_sector'] as $phase)
                <tr>
                    <td rowspan="2">{{ $loop->index + 1 }}</td>
                    <td rowspan="2">{{ $phase['phase'] }}</td>
                    <td>Komitment (Rp)</td>

                    @php
                        $phaseIdx = $loop->index;
                    @endphp
                    @foreach ($data['data']['sectors'] as $item)
                    <td>
                        @if (count($item['budget']['sectorBudget']) <= $phaseIdx)
                                0
                        @else
                            @php
                                $idx = 0;
                            @endphp
                            @while ($idx < count($item['budget']['sectorBudget']))
                                @if ($item['budget']['sectorBudget'][$idx]->phase == $phase['phase'])
                                    {{ number_format($item['budget']['sectorBudget'][$idx]->commitment, 0, ',', '.') }}    
                                    @break
                                @elseif ($idx == count($item['budget']['sectorBudget']))
                                    0     
                                @endif

                                @php
                                    $idx++;
                                @endphp
                            @endwhile
                        @endif
                    </td>
                    @endforeach
                </tr>

                <tr>
                    <td>Realisasi (Rp)</td>
                    @foreach ($data['data']['sectors'] as $item)
                    <td>
                        @if (count($item['budget']['sectorBudget']) <= $loop->index)
                                0
                        @else
                            @php
                                $idx = 0;
                            @endphp
                            @while ($idx < count($item['budget']['sectorBudget']))
                                @if ($item['budget']['sectorBudget'][$idx]->phase == $phase['phase'])
                                    {{ number_format($item['budget']['sectorBudget'][$idx]->realization, 0, ',', '.') }}    
                                    @break
                                @elseif ($idx == count($item['budget']['sectorBudget']))
                                    0     
                                @endif

                                @php
                                    $idx++;
                                @endphp
                            @endwhile
                        @endif
                    </td>
                    @endforeach
                </tr>
            @endforeach
        </tbody>
    </table>

    <h1 style="text-align: center">Rekapitulasi tiap Tahapan</h1>

    <table style="margin-top: 1rem">
        <thead>
            <tr>
                <th>No</th>
                <th>Tahap</th>
                <th>Komitmen (Rp)</th>
                <th>% Komitmen</th>
                <th>Realisasi (Rp)</th>
                <th>% Realisasi</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($data['data']['total']['total_per_sector'] as $item)
                <tr>
                    <td>{{ $loop->index + 1 }}</td>
                    <td>{{ $item['phase'] }}</td>
                    <td>{{ number_format($item['commitment'], 0, ',', '.') }}</td>
                    <td>
                        @if (substr(number_format($item['commitment_percentage'], 2), -2) == '00')
                            {{ $item['commitment_percentage'] }}
                        @else
                            {{ number_format($item['commitment_percentage'], 2) }}
                        @endif
                        %
                    </td>
                    <td>{{ number_format($item['realization'], 0, ',', '.') }}</td>
                    <td>
                        @if (substr(number_format( $item['realization_percentage'], 2), -2) == '00')
                            {{  $item['realization_percentage'] }}
                        @else
                            {{ number_format( $item['realization_percentage'], 2) }}
                        @endif
                        %
                    </td>
                </tr>
            @endforeach
        </tbody>
        <tfoot>
            <tr>
                <td colspan="2">Total</td>
                <td>{{ number_format($data['data']['total']['commitmentTotal'], 0, ',', '.') }}</td>
                <td>
                    @if (substr(number_format($data['data']['total']['commitment_total_percentage'], 2), -2) == '00')
                        {{ $data['data']['total']['commitment_total_percentage'] }}
                    @else
                        {{ number_format($data['data']['total']['commitment_total_percentage'], 2) }}
                    @endif
                    %
                </td>
                <td>{{ number_format($data['data']['total']['realizationTotal'], 0, ',', '.') }}</td>
                <td>
                    @if (substr(number_format($data['data']['total']['realization_total_percentage'], 2), -2) == '00')
                        {{ $data['data']['total']['realization_total_percentage'] }}
                    @else
                        {{ number_format($data['data']['total']['realization_total_percentage'], 2) }}
                    @endif
                    %
                </td>
            </tr>
        </tfoot>
    </table>
    {{dd($data)}}
</body>
</html>