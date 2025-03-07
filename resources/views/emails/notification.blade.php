<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{{ $subject }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
        }
        .header {
            background-color: #0056b3;
            padding: 20px;
            color: white;
            text-align: center;
        }
        .content {
            padding: 20px;
            background-color: #f9f9f9;
            border: 1px solid #ddd;
        }
        .footer {
            margin-top: 20px;
            text-align: center;
            font-size: 12px;
            color: #777;
        }
        .module-tag {
            display: inline-block;
            background-color: #e9ecef;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 12px;
            margin-bottom: 10px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h2>{{ $subject }}</h2>
    </div>

    <div class="content">
        @if(isset($modul))
            <div class="module-tag">{{ ucfirst(str_replace('_', ' ', $modul)) }}</div>
        @endif

        <div>
            {!! $message !!}
        </div>
    </div>

    <div class="footer">
        <p>This is an automated notification from the PUMK System. Please do not reply to this email.</p>
        <p>&copy; {{ date('Y') }} Your Organization Name</p>
    </div>
</body>
</html>
