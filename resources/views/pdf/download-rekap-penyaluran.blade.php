<!doctype html>
<html lang="en">
  <head>
    <!-- Required meta tags -->
    <meta charset="utf-8">
    <!-- Bootstrap CSS -->
    {{-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css" integrity="sha384-xOolHFLEh07PJGoPkLv1IbcEPTNtaed2xpHsD9ESMhqIYd0nLMwNLD69Npy4HI+N" crossorigin="anonymous">
    <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/themify-icons/css/themify-icons.css') }}">
    <script src="https://cdn.jsdelivr.net/npm/jquery@3.5.1/dist/jquery.slim.min.js" integrity="sha384-DfXdz2htPH0lsSSs5nCTpuj/zy4C+OGpamoFVy38MVBnE+IbbVYUew+OrCXaRkfj" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-Fy6S3B9q64WdZWQUiU+q4/2Lc9npb8tCaSX9FK7E8HnRr0Jz8D6OP9dO5Vg3Q9ct" crossorigin="anonymous"></script> --}}

    <title>Export PDF</title>
    {{-- bootstrap style --}}
    <style>
        /* General Layout */
        .row {
        display: flex;
        flex-wrap: wrap;
        margin-left: -15px;
        margin-right: -15px;
        }

        .col-12 {
        width: 100%;
        }

        .col-3 {
        width: 25%;
        }

        .col-4 {
        width: 33.33%;
        }

        /* Text Alignment */
        .text-center {
        text-align: center;
        }

        /* Border and Rounded */
        .border {
        border: 1px solid #dee2e6;
        }

        .rounded {
        border-radius: 0.25rem;
        }

        /* Flexbox Utilities */
        .d-flex {
        display: flex;
        }

        .justify-content-center {
        justify-content: center;
        }

        .align-items-center {
        align-items: center;
        }

        .flex-column{
            flex-direction: column !important;
        }

        /* Margin and Padding */
        .mt-3 {
        margin-top: 1rem;
        }

        .mx-3 {
        margin-left: 1rem;
        margin-right: 1rem;
        }

        .px-3 {
        padding-left: 1rem;
        padding-right: 1rem;
        }

        .m-3 {
        margin: 1rem;
        }

        .m-4 {
        margin: 1.5rem;
        }

        .mt-6 {
            margin-top: 2.5rem;
        }

        .mt-header {
            margin-top: 5rem;
        }

        /* Font Weight */
        .font-weight-bold {
        font-weight: bold;
        }

        /* Headings */
        h5 {
        font-size: 1.25rem;
        font-weight: 400;
        }

        h3 {
        font-size: 1.75rem;
        font-weight: 500;
        }

        /* Card Styles */
        .card {
        border: 1px solid #dee2e6;
        border-radius: 0.25rem;
        background-color: #fff;
        }

        .card-body {
        padding: 1.25rem;
        }

        /* Border and Light Border */
        .border {
        border: 1px solid #dee2e6;
        }

        .border-light {
        border: 1px solid #f8f9fa;
        }

        /* Background and Shadow */
        .bg-light {
        background-color: #f8f9fa;
        }

        .shadow-sm {
        box-shadow: 0 .125rem .25rem rgba(0, 0, 0, .075);
        }

        /* Font Weight */
        .font-weight-normal {
        font-weight: 400;
        }

        /* Text Color */
        .text-dark {
        color: #343a40;
        }

        /* Margin and Padding */
        .ml-2 {
        margin-left: 0.5rem;
        }

        .mb-0 {
        margin-bottom: 0;
        }

        /* Table Styles */
        .table {
        width: 100%;
        margin-bottom: 1rem;
        background-color: transparent;
        }

        .table-bordered {
        border: 1px solid #dee2e6;
        padding: 0.5rem;
        }

        .table-hover tbody tr:hover {
        background-color: #f1f1f1;
        }

        .table-fixed {
        table-layout: fixed;
        }

        .table-secondary {
        background-color: #e9ecef;
        }

        /* Alignment */
        .align-middle {
        vertical-align: middle !important;
        }

        /* Padding */
        .p-3 {
        padding: 1rem;
        }

        .py-2 {
        padding-top: 0.75rem;
        padding-bottom: 0.75rem;
        }

        /* Margin Left */
        .ml-2 {
        margin-left: 0.5rem;
        }

        .text-left {
        text-align: left;
        }

        .text-right {
        text-align: right;
        }
    </style>
    <style>
        @page {
            size: A4;
            margin: 20mm;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 0;
        }
        .content {
            max-width: 210mm;
            margin: 0 auto;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        .page-break {
            page-break-before: always;
            break-after: always;
        }
        #chartdiv {
            width: 200px;
            height: 200px;
        }
    </style>
    <style>
        .progress-tracker {
            display: flex;
            align-items: center;
            justify-content: space-between;
            /* background: #f9f9f9; */
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
            max-width: 100%;
        }

        .step-container {
            display: flex;
            flex-direction: column; /* Stack circle and label vertically */
            align-items: center; /* Center-align circle and label */
            flex: 1; /* Allow even spacing between steps */
            position: relative;
        }

        .circle {
            cursor: pointer;
            width: 24px;
            height: 24px;
            border: 2px solid #ddd;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: #ddd;
            background: #fff;
            transition: all 0.3s ease;
            z-index: 1;
        }

        .circle.completed {
            border-color: #0043ce;
            background: #0043ce;
            color: #fff !important;;
        }

        .circle.active {
            border-color: #0043ce;
            padding-bottom: 3px;
            color: #0043ce; /* Blue text or symbol */
            /* background: #fff; */
        }

        .label {
            margin-top: 8px;
            font-size: 12px;
            text-align: center;
            color: #666;
        }

        .line {
            position: absolute;
            height: 2px;
            background: #ddd;
            top: 12px;
            right: -50%;
            left: 50%;
            transition: background 0.3s ease;
        }

        .line.active-line {
            background: #0043ce;
        }
    </style>
  </head>
  <body>
    <div class="m-4 mt-header">
        <br>
        <br>
        <br>
        <div class="row">
            <div class="col-12 text-center">
                <h5>
                    Penyaluran Dana PUMK
                </h5>
                <h3 class="font-weight-bold">
                    {{$lembagaPenyalurDetail->lembaga_penyaluran->nama_lembaga_penyalur}} ({{$lembagaPenyalurDetail->tahun_penyaluran}})
                </h3>
            </div>
        </div>
        <div class="mt-3 text-center border rounded">
            <h5 class="m-3">
                Progress Dokumentasi Penyaluran
            </h5>
            <div class="d-flex justify-content-center align-items-center">
                {{-- chart --}}
                <img src="{{asset('storage/images/pdf/chart.png')}}" id="exportedImage" style="display: blok; width: 300px; height: 300px; margin-top: 20px;" />

                {{-- progress tracker --}}
                <div class="p-3" style="width: 80%">
                    <div class="progress-tracker">
                        @php
                            $keys = array_keys($progressDokumentasiPenyaluran['steps']);
                        @endphp
                        @foreach ($progressDokumentasiPenyaluran['steps'] as $index => $step)
                            <div class="step-container">
                                {{-- Circle --}}
                                <button class="circle {{$step['completed'] ? "completed" : ($step['active'] ? "active" : "")}}">
                                    {{$step['completed'] ? "✓" : ($step['active'] ? "●" : "")}}
                                </button>
                                {{-- Label --}}
                                <span class="label">{{$step['label']}}</span>
                                {{-- Line Connecting Step --}}
                                @if ($index != "spm_pum")
                                <div
                                    class="line {{($step['completed'] || $step['completed']) ? "active-line" : "" }}"
                                ></div>

                                @endif
                            </div>
                        @endforeach

                    </div>
                </div>
            </div>
            <div class="my-4">
                <div class="row m-3 d-flex flex-nowrap overflow-auto">
                    <div class="col-3">
                        <div class="card border-light shadow-sm text-center bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class="ti-bookmark-alt"></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Tanggal Mulai
                                    </h6>
                                </div>
                                <div class="font-weight-bold mb-0 text-dark font-weight-bold py-2" style="font-size: 1.25rem">
                                    @php
                                        $date=$progressDokumentasiPenyaluran['tanggalMulai'] ? date_create($progressDokumentasiPenyaluran['tanggalMulai']) : null;
                                    @endphp
                                    {{$date ? date_format($date,"d F Y") : '-'}}
                                </div>
                                <div class="mb-0 text-dark" style="font-size: 0.8 rem">
                                    {{$date=$progressDokumentasiPenyaluran['tanggalMulaiBy'] ? "By ".$date=$progressDokumentasiPenyaluran['tanggalMulaiBy'] : ""}}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class="ti-bookmark-alt"></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Update Terakhir
                                    </h6>
                                </div>
                                <div class="font-weight-bold mb-0 text-dark font-weight-bold py-2" style="font-size: 1.25rem">
                                    @php
                                        $date=$progressDokumentasiPenyaluran['updateTerakhir'] ? date_create($progressDokumentasiPenyaluran['updateTerakhir']) : null;
                                    @endphp
                                    {{$date ? date_format($date,"d F Y") : '-'}}
                                </div>
                                <div class="mb-0 text-dark" style="font-size: 0.8 rem">
                                    {{$date=$progressDokumentasiPenyaluran['updateTerakhirBy'] ? "By ".$date=$progressDokumentasiPenyaluran['updateTerakhirBy'] : ""}}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class="ti-bookmark-alt"></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Status Terkini
                                    </h6>
                                </div>
                                <div class="font-weight-bold mb-0 text-dark font-weight-bold" style="font-size: 1.25rem">
                                    {{$progressDokumentasiPenyaluran['statusTerkini'] ? $progressDokumentasiPenyaluran['statusTerkini'] : '-'}}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-3" >
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class="ti-bookmark-alt"></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Tahapan Selanjutnya
                                    </h6>
                                </div>
                                <div class="font-weight-bold mb-0 text-dark font-weight-bold" style="font-size: 1.25rem">
                                    {{$progressDokumentasiPenyaluran['tahapanTerkini'] ? $progressDokumentasiPenyaluran['tahapanTerkini'] : '-'}}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
        <div class="mt-3 border rounded">
            <h5 class="m-3">
                Detail Lembaga Penyalur
            </h4>
            <div class="m-3">
                {{-- vertikal table --}}
                <table class="table table-bordered">
                    <tbody>
                        @foreach ($detailLembagaPenyalur['lembagaPenyalurLabels'] as $label)
                            <tr>
                                <th class="table-secondary table-bordered text-left" style="width: 40vw; font-size: 0.9rem;">{{$label['label']}}</th>
                                <td class="table-bordered" style="font-size: 0.8rem;">{{$detailLembagaPenyalur["lembagaPenyalurData"][$label['key']]}}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
            <h5 class="m-3">History Penyaluran</h5>
            <div class="m-3">
                {{-- horizontal table --}}
                <table class="table table-hover table-fixed table-bordered">
                    <thead style="font-size: 0.9rem" class="table-secondary text-center align-middle">
                        <tr>
                            <th class="table-bordered">Tahun Penyaluran</th>
                            <th class="table-bordered">Jumlah Penyaluran</th>
                            <th class="table-bordered">Provinsi Penyaluran</th>
                            <th class="table-bordered">Wilayah Penyaluran</th>
                        </tr>
                    </thead>
                    <tbody style="font-size: 0.8rem">
                        @foreach ($detailLembagaPenyalur["historyPenyaluran"] as $history)
                            <tr>
                                <td class="text-center table-bordered">{{$history->tahun_penyaluran}}</td>
                                <td class="text-right table-bordered">Rp. {{number_format($history->jumlah_anggaran,0,",",".")}}</td>
                                <td class="table-bordered">{{$history->province}}</td>
                                <td class="table-bordered">{{$history->city}}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>
        <div class="page-break"></div>
        <div class="mt-3 border rounded">
            <h5 class="m-3">
                Perhitungan Angsuran
            </h4>
            <div class="m-3">
                {{-- vertikal table --}}
                <table class="table table-bordered">
                    <tbody>
                        @foreach ($perhitunganAngsuran['perhitunganLabels'] as $label)
                            <tr>
                                <th class="table-secondary table-bordered text-left" style="width: 40vw; font-size: 0.9rem;">{{$label['label']}}</th>
                                <td class="table-bordered" style="font-size: 0.8rem;">{{($label['key'] == 'jumlah_anggaran_pumk') ? "Rp. ". number_format($perhitunganAngsuran["perhitunganData"][$label['key']],0,",",".") :$perhitunganAngsuran["perhitunganData"][$label['key']]}}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
            <div class="my-3">
                <div class="row p-3 mx-3" style="background-color: #f0f2f4">
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Status Keterlambatan
                                    </h6>
                                </div>
                                <p class="font-weight-bold mb-0 text-dark font-weight-bold h4 py-2">
                                    {{$perhitunganAngsuran['konklusiAngsuran']['statusKeterlambatan']}}
                                </p>
                                <div class="mb-0 text-dark">
                                    Rata-rata terlambat {{$perhitunganAngsuran['konklusiAngsuran']['rataRataKeterlambatan']}} hari
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Total Telah Dibayarkan
                                    </h6>
                                </div>
                                <p class="font-weight-bold mb-0 text-dark font-weight-bold h4 py-2">
                                    Rp. {{number_format($perhitunganAngsuran['konklusiAngsuran']['totalPembayaranSaatIni'],0,",",".")}}
                                </p>
                                <div class="mb-0 text-dark">
                                    @php
                                        $date=$perhitunganAngsuran['konklusiAngsuran']['tglBayarTerakhir'] ? date_create($perhitunganAngsuran['konklusiAngsuran']['tglBayarTerakhir']) : null;
                                    @endphp

                                    {{$date ? "Per ".date_format($date,"d/m/Y") : ""}}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Jadwal Pembayaran Berikutnya
                                    </h6>
                                </div>
                                <p class="font-weight-bold mb-0 text-dark font-weight-bold h4 py-2">
                                    @php
                                        $date=date_create($perhitunganAngsuran['konklusiAngsuran']['jadwalPembayaranBerikutnya'])
                                    @endphp
                                    {{date_format($date,"d F Y")}}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row p-3 mx-3 my-3" style="background-color: #f0f2f4">
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Persentase Pembayaran
                                    </h6>
                                </div>
                                <p class="font-weight-bold mb-0 text-dark font-weight-bold h4 py-2">
                                    {{$perhitunganAngsuran['konklusiAngsuran']['persentasePembayaran']}}%
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Periode Angsuran (Terbayar)
                                    </h6>
                                </div>
                                <p class="font-weight-bold mb-0 text-dark font-weight-bold h4 py-2">
                                    {{$perhitunganAngsuran['konklusiAngsuran']['periodeAngsuranTerbayar']}}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3 bg-light rounded" style="height: 20vh">
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <h6 class="font-weight-normal text-dark ml-2">
                                        Nilai Pembayaran Berikutnya
                                    </h6>
                                </div>
                                <p class="font-weight-bold mb-0 text-dark font-weight-bold h4 py-2">
                                    Rp. {{number_format($perhitunganAngsuran['konklusiAngsuran']['nilaiPembayaranBerikutnya'],0,",",".")}}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="m-3">
                {{-- horizontal table --}}
                <table class="table table-hover table-fixed table-bordered">
                    <thead style="font-size: 0.9rem" class="table-secondary text-center align-middle">
                        <tr>
                            @foreach ($perhitunganAngsuran['detailAngsuranLabels'] as $label)
                                <th class="table-bordered">{{$label['header']}}</th>
                            @endforeach
                        </tr>
                    </thead>
                    <tbody style="font-size: 0.8rem">
                        @if ($lembagaPenyalurDetail?->kartu_angsuran?->jadwal_kartu_angsuran_details_pumk)
                            @foreach ($lembagaPenyalurDetail?->kartu_angsuran?->jadwal_kartu_angsuran_details_pumk ?? [] as $data)
                                <tr>
                                    <td class="text-center table-bordered">{{$data->angsuran_ke}}</td>
                                    <td class="text-center table-bordered">{{$data->bulan}}</td>
                                    <td class="text-right table-bordered">Rp. {{number_format($data->bunga,0,",",".")}}</td>
                                    <td class="text-right table-bordered">Rp. {{number_format($data->pokok,0,",",".")}}</td>
                                    <td class="text-right table-bordered">Rp. {{number_format($data->nilai_angsuran_per_bulan,0,",",".")}}</td>
                                    <td class="text-center table-bordered">
                                        @if ($data->status != "pending")
                                            <div class="p-2 badge {{($data->status == "tepat waktu") ? "badge-success" : (($data->status == "terlambat") ? "badge-danger" : "badge-secondary")}}">
                                                {{$data->status}}
                                            </div>
                                        @endif
                                    </td>
                                    <td class="text-right table-bordered">Rp. {{number_format($data->jasa_admin_porsi_BUMN,0,",",".")}}</td>
                                    <td class="text-right table-bordered">Rp. {{number_format($data->jasa_admin_porsi_BAV_PMVD,0,",",".")}}</td>
                                    <td class="text-right table-bordered">Rp. {{number_format($data->total_bayar_ke_SMI,0,",",".")}}</td>
                                    <td class="text-right table-bordered">Rp. {{number_format($data->sisa_pokok,0,",",".")}}</td>
                                </tr>
                            @endforeach
                        @else
                            <tr>
                                <td colSpan="{{count($perhitunganAngsuran['detailAngsuranLabels'])}}" class="text-center my-4">
                                    No data available
                                </td>
                            </tr>
                        @endif
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  </body>
</html>

