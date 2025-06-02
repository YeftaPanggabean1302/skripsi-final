<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Surat Penolakan Proposal</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #fdfdfd;
            background-image: url('{{ public_path("images/pdf/background_surat_penolakan.png") }}');
            background-size: cover;
            background-repeat: no-repeat;
            background-position: top left;
            width: 100vw;
            height: 100vh;
        }
        .content-wrapper {
            width: 90%;
            margin: 180px auto 0 auto; /* push content down to avoid header */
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
            margin-top: 60px;
            margin-bottom: 0;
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
                <td>{{ $proposal->no_proposal ?? '[nomor surat]' }}</td>
                <td style="width: 200px; text-align: right;">
                    {{ \Carbon\Carbon::parse($proposal->tanggal_proposal)->format('d F Y') ?? '[tanggal]' }}
                </td>
            </tr>
            <tr>
                <td>Kepada Yth.</td>
                <td>:</td>
                <td colspan="2">
                    {{ $proposal->lembagaPenerimaBantuan->nama ?? '[nama]' }}<br>
                    {{ $proposal->lembagaPenerimaBantuan->alamat ?? '[alamat]' }}
                </td>
            </tr>
        </table>

        <div class="perihal">
            <b>Perihal&nbsp;: Informasi Tentang Proposal Kegiatan Tanggung Jawab Sosial dan Lingkungan</b>
        </div>

        <div class="content">
            Dengan hormat,<br><br>
            Salam sejahtera dan teriring doa semoga Bapak/Ibu senantiasa dikaruniai kesehatan dan kesuksesan dalam menjalankan tugas.<br><br>
            Dengan ini kami mengucapkan terima kasih atas pengajuan proposal permohonan bantuan kegiatan/program Tanggung Jawab Sosial dan Lingkungan (TJSL) yang diajukan kepada PT Sarana Multi Infrastruktur (Persero) (PT SMI), pada tanggal {{ \Carbon\Carbon::parse($proposal->tanggal_proposal)->format('d F Y') ?? '[tanggal]' }} dengan judul <b>"{{ $proposal->judul }}"</b>.<br><br>
            Berdasarkan hasil kajian awal terhadap proposal yang diajukan, dapat kami informasikan bahwa saat ini <b>PT SMI dalam posisi untuk belum dapat berpartisipasi terhadap kegiatan/program tersebut.</b> Namun besar harapan kami agar kerja sama antara PT SMI dan {{ $proposal->lembagaPenerimaBantuan->nama ?? '[nama lembaga]' }} dapat terjalin pada lain kesempatan.<br><br>
            Demikian surat pemberitahuan ini kami sampaikan, atas perhatian dan kerja sama Bapak/Ibu kami ucapkan terima kasih.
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
