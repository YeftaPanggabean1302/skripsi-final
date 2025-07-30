<!DOCTYPE html>
<html>

</html>

<head>
    <meta charset="utf-8">
    <title>Pergantian PIC Program Bantuan TJSL</title>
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
            display: flex;
            align-items: center;
            justify-content: flex-start;
        }

        .header img {
            height: 50px;
            margin-right: 16px;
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
    </style>
</head>

<body>
    <div class="container">
        <img width="80" height="80" style="margin-bottom: 1em" src="https://www.ptsmi.co.id/cfind/source/images/logo2.png">
        <div class="header">
            <h3 style="margin: 0;">Pergantian PIC Program Bantuan TJSL</h3>
        </div>
        <div class="content">
            <p>Hallo Penerima {{ $namaPenerima }},</p>
            <p>Telah dilakukan perubahan PIC untuk data proposal berikut:</p>
            <ul>
                <li><strong>No. Proposal :</strong> {{ $proposalNo }}</li>
                <li><strong>Nama Lembaga Penerima :</strong> {{ $namaLembaga }}</li>
                <li><strong>Stakeholder :</strong> {{ $stakeholder }}</li>
                <li><strong>Tahapan Dokumen :</strong> {{ $step ?? '-' }}</li>
                <li><strong>From PIC :</strong> {{ $fromPic ?? '-' }}</li>
                <li><strong>To PIC :</strong> {{ $toPic ?? '-' }}</li>
            </ul>
            <p>Silahkan Cek pada system untuk informasi lebih lanjut</p>
        </div>

        <div class="footer">
            <p>Ini adalah email notifikasi otomatis. Mohon tidak membalas email ini.</p>
        </div>
    </div>
</body>

</html>
