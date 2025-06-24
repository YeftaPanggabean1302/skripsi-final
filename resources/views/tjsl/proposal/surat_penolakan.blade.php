<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <title>Surat Penolakan Proposal</title>
    <style>
        body {
            font-family: 'Times New Roman', Times, serif;
            margin: 0;
            padding: 0;
            background-color: #fdfdfd;
            background-image: url('{{ public_path('images/pdf/background_surat_penolakan.png') }}');
            background-size: cover;
            background-repeat: no-repeat;
            background-position: top left;
            width: 100vw;
            height: 100vh;
        }

        .content-wrapper {
            width: 90%;
            margin: 180px auto 0 auto;
            /* push content down to avoid header */
            padding: 0 40px 40px 40px;
        }

        .meta-table {
            width: 100%;
            margin-bottom: 16px;
            font-size: 13px;
        }

        .meta-table td {
            vertical-align: top;
            padding-bottom: 2px;
        }

        .perihal {
            margin-bottom: 16px;
        }

        .perihal b {
            font-weight: bold;
        }

        .content {
            font-size: 13px;
            text-align: justify;
        }

        .signature {
            margin-top: 40px;
            font-size: 13px;
        }

        .company {
            font-weight: bold;
            margin-bottom: 40px;
        }

        .sign-name {
            font-weight: bold;
            margin-top: 90px;
            margin-bottom: 0;
            text-decoration: underline;
        }

        .sign-title {
            margin-top: 0;
        }

        .footer-note {
            margin-top: 40px;
            font-size: 11px;
            font-style: italic;
        }
    </style>
</head>

<body>
    <div class="content-wrapper">
        <table class="meta-table">
            <tr>
                <td style="width: 60px;">No.</td>
                <td style="width: 10px;">:</td>
                <td>{{ $proposal->nomor_penolakan ?? '[nomor surat]' }}</td>
                <td style="width: 200px; text-align: right;">
                    {{ \Carbon\Carbon::parse($proposal->tanggal_proposal)->format('d F Y') ?? '[tanggal]' }}
                </td>
            </tr>
            <tr>
                <td></td>
            </tr>
            <tr>
                <td></td>
            </tr>
            <tr>
                <td colspan="4">Kepada Yth.</td>
            </tr>
            <tr>
                <td colspan="4" style="font-weight: 600">
                    {{ $proposal->lembagaPenerimaBantuan->nama ?? '' }}<br>
                </td>
            </tr>
            <tr>
                <td style="font-weight: 600">di tempat.</td>
            </tr>
        </table>

        <div class="perihal">
            <b>Perihal&nbsp;: Informasi Tentang Proposal Kegiatan Tanggung Jawab Sosial dan Lingkungan</b>
        </div>

        <div class="content">
            Dengan hormat,<br><br>
            Salam sejahtera dan teriring doa semoga Bapak/Ibu <b>{{ $proposal->lembagaPenerimaBantuan->nama ?? '' }}</b>
            beserta seluruh jajaran
            senantiasa dikaruniai kesehatan dan kesuksesan dalam menunaikan tugas.<br><br>
            Perkenankan kami mengucapkan terima kasih atas pengajuan proposal permohonan bantuan kegiatan/program
            Tanggung Jawab Sosial dan Lingkungan (TJSL) yang Ibu/Bapak sampaikan
            kepada PT Sarana Multi Infrastruktur (Persero) atau PT SMI, pada
            <b>{{ \Carbon\Carbon::parse($proposal->tanggal_proposal)->format('d F Y') ?? '' }}</b> tentang program
            <b>{{ $proposal->judul ?? '' }}</b>.<br><br>
            Berdasarkan hasil kajian awal terhadap proposal yang Ibu/Bapak ajukan, dapat kami informasikan bahwa saat
            ini <b>PT SMI dalam posisi untuk belum dapat berpartisipasi
            terhadap kegiatan/program tersebut.</b> Namun besar harapan kami agar kerja sama antara PT SMI dan
            <b>{{ $proposal->lembagaPenerimaBantuan->nama ?? '' }}</b> akan dapat terjalin pada lain
            kesempatan.<br><br>
            Demikian surat pemberitahuan ini kami sampaikan, atas perhatian Ibu/Bapak kami ucapkan terima kasih.
        </div>

        <div class="signature">
            <div class="company">PT SARANA MULTI INFRASTRUKTUR (PERSERO)</div>
            <div class="sign-name">Ramona Harimurti</div>
            <div class="sign-title">Kepala Divisi Sekretariat Perusahaan</div>
            <div class="footer-note">
                “Keterangan: Dokumen ini ditandatangani secara elektronik”
            </div>
        </div>
    </div>
</body>

</html>
