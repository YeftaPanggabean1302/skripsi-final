<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>Status Reminder Covenant</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            color: #333;
        }

        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            background: #f8f9fa;
            padding: 15px;
            text-align: center;
            border-bottom: 2px solid #ddd;
        }

        .status-approved {
            color: #0a7d33;
        }

        .status-rejected {
            color: #c00;
        }

        .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 12px;
            color: #777;
            border-top: 1px solid #ddd;
            padding-top: 20px;
        }

        .badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 4px;
            background: #eee;
            font-size: 12px;
        }
    </style>
</head>

<body>
    <div class="container">
        <img width="80" height="80" style="margin-bottom:1em"
            src="https://www.ptsmi.co.id/cfind/source/images/logo2.png" alt="Logo">
        <div class="header">
            <h3>Status Dokumen Covenant {{ $newStatus }} </h3>
        </div>
        <p>Halo {{ $recipientName }},</p>
        <p>Dokumen Covenant telah {{ $newStatus }} Oleh Team Leader, {{ $actionByName }}</p>
        <ul>
            <li><strong>Nomor Proposal:</strong> {{ $nomor_proposal }}</li>
            <li><strong>Nama Dokumen Covenant:</strong> {{ $reminderName }}</li>
            <li><strong>Status Dokumen Covenant:</strong> {{ $newStatus }}</li>
            @if ($reasons ?? false)
                <li><strong>Catatan:</strong> {{ $reasons }}</li>
            @endif

        </ul>
        <p>Silakan cek sistem untuk detail lebih lanjut.</p>
        <div class="footer">
            <p>Email ini dikirim otomatis, mohon tidak membalas.</p>
        </div>
    </div>
</body>

</html>
