<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Status Proposal Disetujui</title>
    <style>
        body { font-family: Arial, sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f8f9fa; padding: 15px; text-align: center; border-bottom: 2px solid #ddd; }
        .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #777; border-top: 1px solid #ddd; padding-top: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <img width="80" height="80" style="margin-bottom: 1em" src="https://www.ptsmi.co.id/cfind/source/images/logo2.png">
        <div class="header">
            <h3>Status Proposal Disetujui</h3>
        </div>
        <div class="content">
            <p>Proposal berikut telah disetujui Oleh Team Leader, {{ $teamLeaderName }}:</p>
            <ul>
                <li><strong>No. Proposal:</strong> {{ $proposalNo }}</li>
                <li><strong>Pembuat Proposal:</strong> {{ $picName }}</li>
            </ul>
            <p>Silakan cek sistem untuk detail lebih lanjut.</p>
        </div>
        <div class="footer">
            <p>Email ini dikirim otomatis, mohon tidak membalas.</p>
        </div>
    </div>
</body>
</html>
