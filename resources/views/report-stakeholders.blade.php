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
    <h1 style="text-align: center">Report Stakeholder</h1>
    <div style="display: flex; justify-items: center; align-items: center; justify-content: center; gap: 4rem">
        <h2>Pada Tahun: {{ $data['year'] ?? "-" }}</h2>
    </div>

    <h1 style="text-align: center">Laporan Berdasarkan Tahapan</h1>
    <table>
        <thead>
            <tr>
                <th>No</th>
                <th>Nama Proposal</th>
                <th>Tahap</th>
                <th>Stakeholder</th>
                <th>Pengusul</th>
                <th>Direktorat</th>
                <th>Anggaran</th>
                <th>Status</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($data['data'] as $item)
            <tr>
                <td>{{ $loop->index + 1 }}</td>
                <td>{{ $item['title'] }}</td>
                <td>{{ $item['batch'] }}</td>
                <td>{{ $item['stakeholder_name'] }}</td>
                <td>{{ $item['stakeholder_proposer'] }}</td>
                <td>{{ $item['stakeholder_proposer'] }}</td>
                <td>{{ $item['stakeholder_department'] }}</td>
                <td>{{ $item['proposed_budget'] }}</td>
                <td>{{ $item['proposal_status'] }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
