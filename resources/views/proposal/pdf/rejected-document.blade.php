<!DOCTYPE html>
<html>

<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/meyer-reset/2.0/reset.min.css">
</head>
<style>
    body {
        font-family: 'Times New Roman', sans-serif;
        font-size: 16px;
        line-height: 1.5;
        margin: 50px 40px;
    }

    blockquote,
    dd,
    dl,
    figure,
    h1,
    h2,
    h3,
    h4,
    h5,
    h6,
    hr,
    p,
    pre {
        margin: 0
    }

    #head table {
        width: 50%;
        float: left;
    }

    #head #date {
        width: 50%;
        float: right;
        text-align: right;
        margin-bottom: 40px;
    }

    #logo {
        height: 80px;
        margin-top: -35px;
        margin-left: -30px;
    }
</style>

<body>
    <img id="logo" src="https://seremonia.id/wp-content/uploads/2018/03/smi-logo.png" alt="">
    <div id="head">
        <table>
            <tr>
                <td>No:</td>
                <td><b>{{ $rejected_number }}</b></td>
            </tr>
        </table>
        <div id="date"><b>Jakarta, {{ date('d F Y') }}</b></div>
    </div>

    <div id="body">
        <p>Kepada Yth.</p>
        <p><strong>{{ $stakeholder_proposer }}</strong></p>
        <p><strong>{{ $stakeholder_institution }}</strong></p>
        <p>di</p>
        <p>{{ $stakeholder_address }}</p>
        <p>{{ $stakeholder_phone_number }}</p>
        <p><br></p>
        <p><br></p>
        <p>Perihal :<strong> Informasi Tentang Proposal Kegiatan Tanggung Jawab Sosial dan Lingkungan</strong></p>
        <p><br></p>
        <p><br></p>
        <p>Dengan hormat,</p>
        <p><br></p>
        <p>Salam sejahtera dan teriring doa semoga Bapak beserta seluruh&nbsp;jajaran senantiasa dikaruniai kesehatan
            dan kesuksesan dalam menunaikan tugas.</p>
        <p><br></p>
        <p>Perkenankan kami mengucapkan terima kasih atas pengajuan proposal permohonan bantuan kegiatan/program
            Tanggung Jawab Sosial dan Lingkungan (TJSL) yang Bapak sampaikan kepada PT Sarana Multi Infrastruktur
            (Persero) atau PT SMI, pada tanggal {{ $proposal_date }}<span style="color: rgb(251, 0, 7);"> </span>tentang
            program {{ $proposal_title }}.</p>
        <p><br></p>
        <p>Berdasarkan hasil kajian awal yang kami lakukan terhadap proposal yang Bapak ajukan, dapat kami informasikan
            bahwa saat ini <strong>PT SMI dalam posisi belum dapat berpartisipasi terhadap kegiatan/program
                tersebut</strong>. Namun besar harapan kami agar kerja sama antara PT SMI dan
            {{ $stakeholder_institution }}<span style="color: rgb(251, 0, 7);"> </span>akan dapat terjalin pada lain
            kesempatan.</p>
        <p><br></p>
        <p>Demikian surat pemberitahuan ini kami sampaikan, atas perhatian Bapak kami ucapkan terima kasih.&nbsp;</p>
        <p><br></p>
        <p><br></p>
        <p><br></p>
        <p><strong>PT SARANA MULTI INFRASTRUKTUR (PERSERO)</strong></p>
        <p><br></p>
        <p><br></p>
        <p><br></p>
        <p><br></p>
        <p><br></p>
        <p><strong>Ramona Harimurti</strong></p>
        <p>Kepala Divisi Sekretariat Perusahaan</p>
    </div>
</body>

</html>
