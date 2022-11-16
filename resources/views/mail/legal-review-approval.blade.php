<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title></title>
    <style>
        body {
            font-family: 'Times New Roman', sans-serif;
            font-size: 16px;
            margin: 0;
            padding: 0;
            background-color: #a5a5a5;
        }
        .container {
            margin: 50px auto;
            width: 762px;
            padding: 20px;
            border-left: 1px solid #eaeaea;
            border-right: 1px solid #eaeaea;
            background-color: white;
        }
        table, th, td {
            border-collapse: collapse;
        }
    </style>
</head>
<body>
    <div class="container">
        {!! $body !!}

        <div style="margin-bottom: 25px">_______________________________________________________________</div>

        <div>
            <table class="table no-border" style="width: fit-content">
                <tr>
                    <td style="padding-right: 50px">
                        <img style="height: 100px" src="{{ asset('images/smi.png') }}" alt="">
                    </td>
                    <td style="padding-right: 10px">
                        <div style="font-size: 14px; color: #984806; font-family: 'Times New Roman'">Gedung Sahid Sudirman Centre, 47th & 48th Floor,</div>
                        <div style="font-size: 14px; color: #984806; font-family: 'Times New Roman'">Jl.‌ ‌Jend.‌ ‌Sudirman‌ ‌No.86</div>
                        <div style="font-size: 14px; color: #984806; font-family: 'Times New Roman'">Jakarta‌ ‌Pusat‌ ‌10210,‌ ‌Indonesia‌</div>
                        <div><span class="kix-wordhtmlgenerator-word-node" style="font-size:12px;font-family:'Times New Roman';color:#17365d;background-color:transparent;font-weight:400;font-style:normal;font-variant:normal;text-decoration:none;vertical-align:baseline;white-space:pre;">Ph‌  ‌:‌ ‌(62-21)‌ ‌80825288‌ ‌(hunting)‌<span class="goog-inline-block" style="width:4.84375px;height:12.799999999999999px">&nbsp;</span>‌</span></div>
                        <div><span class="kix-wordhtmlgenerator-word-node" style="font-size:12px;font-family:'Times New Roman';color:#17365d;background-color:transparent;font-weight:400;font-style:normal;font-variant:normal;text-decoration:none;vertical-align:baseline;white-space:pre;">Fax:‌ ‌(62-21)‌ ‌80825258‌<span class="goog-inline-block" style="width:4.84375px;height:12.799999999999999px">&nbsp;</span>‌</span></div>
                        <div><a href="http://www.ptsmi.co.id/">www.ptsmi.co.id</a></div>
                    </td>
                </tr>
            </table>
        </div>
    </div>
</body>
</html>
