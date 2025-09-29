<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{{ $header ?? 'Dokumen Covenant Jatuh Tempo' }}</title>
    <style>
        body { font-family: Arial, sans-serif; color:#333; }
        .container { max-width:600px;margin:0 auto;padding:20px; }
        .header { background:#f8f9fa;padding:15px;text-align:center;border-bottom:2px solid #ddd; }
        .footer { margin-top:30px;text-align:center;font-size:12px;color:#777;border-top:1px solid #ddd;padding-top:20px; }
        ul { line-height:1.5; }
    </style>
</head>
<body>
<div class="container">
    <img width="80" height="80" style="margin-bottom:1em" src="https://www.ptsmi.co.id/cfind/source/images/logo2.png" alt="Logo">
    <div class="header">
        <h3>{{ $header ?? 'Dokumen Covenant Jatuh Tempo' }}</h3>
    </div>

    <p>Halo {{ $adminUserName ?? 'Admin TJSL' }},</p>
    <p>Dokumen Covenant sudah masuk tanggal jatuh tempo, segera lengkapi dokumen Covenant anda pada:</p>
    <ul>
        <li><strong>Nomor Proposal:</strong> {{ $proposalNumber ?? '-' }}</li>
        <li><strong>Nama Dokumen Covenant:</strong> {{ $namaDokumen ?? '-' }}</li>
        {{-- <li><strong>Sisa Hari Jatuh Tempo:</strong>
            @if(isset($daysRemaining))
                @if($daysRemaining == 0)
                    Dokumen ini sudah jatuh tempo
                @else
                    {{ $daysRemaining . ' hari lagi' }}
                @endif
            @else
                -
            @endif
        </li> --}}
    </ul>
    <p>Silakan cek sistem untuk tindak lanjut.</p>

    <div class="footer">
        <p>Email ini dikirim otomatis, mohon tidak membalas.</p>
    </div>
</div>
</body>
</html>
