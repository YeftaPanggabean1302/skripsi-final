<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Notifikasi Reminder</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #f8f9fa;
            padding: 15px;
            text-align: center;
            border-bottom: 2px solid #ddd;
        }
        .content {
            padding: 20px 0;
        }
        .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 12px;
            color: #777;
            border-top: 1px solid #ddd;
            padding-top: 20px;
        }
        .status-approved {
            color: #28a745;
            font-weight: bold;
        }
        .status-rejected {
            color: #dc3545;
            font-weight: bold;
        }
        .status-pending {
            color: #fd7e14;
            font-weight: bold;
        }
        .action-button {
            display: inline-block;
            padding: 10px 20px;
            background-color: #007bff;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 15px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Notifikasi Reminder</h2>
        </div>

        <div class="content">
            @if(isset($data['custom_message']))
                {!! $data['custom_message'] !!}
            @else
                <h3>Reminder Dokumen: {{ $data['reminder_name'] }}</h3>

                @if(strtolower($data['status']) === 'upload_reminder')
                    <p>
                        Status: <span class="status-pending">Menunggu Persetujuan</span>
                    </p>

                    <p>Dokumen baru telah diunggah dan memerlukan persetujuan Anda.</p>
                    <p>Dokumen: <strong>{{ $data['reminder_name'] }}</strong></p>
                    <p>Diunggah pada: {{ $data['approval_date'] }}</p>

                    @if(!empty($data['remarks']))
                        <p><strong>Catatan:</strong> {{ $data['remarks'] }}</p>
                    @endif

                    <p>Silakan periksa dan tinjau dokumen tersebut untuk disetujui atau ditolak.</p>

                    {{-- <a href="{{ config('app.url') }}/dashboard" class="action-button">Lihat Dokumen</a> --}}
                @else
                    <p>
                        Status:
                        @if(strtolower($data['status']) === 'disetujui')
                            <span class="status-approved">Disetujui</span>
                        @else
                            <span class="status-rejected">Ditolak</span>
                        @endif
                    </p>

                    <p>Disetujui oleh: {{ $data['approver'] }}</p>
                    <p>Tanggal: {{ $data['approval_date'] }}</p>

                    @if(!empty($data['remarks']))
                        <p><strong>Catatan:</strong> {{ $data['remarks'] }}</p>
                    @endif

                    <p>
                        @if(strtolower($data['status']) === 'disetujui')
                            Selamat! Dokumen reminder Anda telah disetujui.
                        @else
                            Mohon maaf, dokumen reminder Anda ditolak. Silakan periksa catatan di atas dan unggah kembali dokumen yang dibutuhkan.
                        @endif
                    </p>
                @endif
            @endif
        </div>

        <div class="footer">
            <p>Ini adalah email notifikasi otomatis. Mohon tidak membalas email ini.</p>
        </div>
    </div>
</body>
</html>
