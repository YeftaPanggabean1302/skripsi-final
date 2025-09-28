<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Covenant Baru Dibuat</title>
    <style>
        body { font-family: Arial, sans-serif; color:#333; }
        .container { max-width:600px;margin:0 auto;padding:20px; }
        .header { background:#f8f9fa;padding:15px;text-align:center;border-bottom:2px solid #ddd; }
        .footer { margin-top:30px;text-align:center;font-size:12px;color:#777;border-top:1px solid #ddd;padding-top:20px; }
        .badge { display:inline-block;padding:4px 10px;border-radius:4px;background:#007bff;color:#fff;font-size:12px; }
        a.button { background:#007bff;color:#fff;padding:10px 14px;border-radius:4px;text-decoration:none;display:inline-block;margin-top:15px; }
    </style>
</head>
<body>
<div class="container">
    <img width="80" height="80" style="margin-bottom:1em" src="https://www.ptsmi.co.id/cfind/source/images/logo2.png" alt="Logo">
    <div class="header">
        <h3>Covenant Baru Dibuat</h3>
    </div>
    <p>Halo {{ $recipientName }},</p>
    <p>Sebuah covenant baru membutuhkan proses persetujuan / pemantauan Anda:</p>
    <ul>
        <li><strong>Nama Covenant:</strong> {{ $covenantName }}</li>
        <li><strong>Lembaga:</strong> {{ $lembagaName ?? '-' }}</li>
        <li><strong>Tahun Penyaluran:</strong> {{ $tahunPenyaluran ?? '-' }}</li>
        <li><strong>Periode:</strong> {{ $periode ?? '-' }}</li>
        <li><strong>Dibuat Oleh:</strong> {{ $createdByName ?? '-' }}</li>
    </ul>
    <p>Silakan masuk ke sistem untuk tindakan lebih lanjut.</p>
    <div class="footer">
        <p>Email ini dikirim otomatis, mohon tidak membalas.</p>
    </div>
</div>
</body>
</html>
