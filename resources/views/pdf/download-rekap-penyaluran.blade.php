<!doctype html>
<html lang="en">
  <head>
    <!-- Required meta tags -->
    <meta charset="utf-8">
    <!-- Bootstrap CSS -->
    {{-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css" integrity="sha384-xOolHFLEh07PJGoPkLv1IbcEPTNtaed2xpHsD9ESMhqIYd0nLMwNLD69Npy4HI+N" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/jquery@3.5.1/dist/jquery.slim.min.js" integrity="sha384-DfXdz2htPH0lsSSs5nCTpuj/zy4C+OGpamoFVy38MVBnE+IbbVYUew+OrCXaRkfj" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-Fy6S3B9q64WdZWQUiU+q4/2Lc9npb8tCaSX9FK7E8HnRr0Jz8D6OP9dO5Vg3Q9ct" crossorigin="anonymous"></script> --}}
    <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/themify-icons/css/themify-icons.css') }}">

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

        .py-1 {
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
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

        .px-4 {
            padding-right: 1.5rem !important;
            padding-left: 1.5rem !important;
        }

        .h-100{
            height: 100% !important;
        }

        .w-100{
            width: 100% !important;
        }

        .position-absolute{
            position: absolute !important;
        }

        .footer {
            /* position: fixed; */
            bottom: 10px;
            left: 0;
            right: 0;
            text-align: right;
            font-size: 0.8rem;
            font-weight: bold;
            font-style: italic;
            color: #666;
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
            align-items: start;
            justify-content: space-between;
            /* background: #f9f9f9; */
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
            max-width: 100%;
            z-index: -1;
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
            border: 2px solid #F3363C;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: #F3363C;
            background: #FFD6D7;
            transition: all 0.3s ease;
            z-index: 1;
        }

        .circle.completed {
            border-color: #0FAE44;
            background: #0FAE44;
            color: #fff !important;;
        }

        .circle.active {
            border-color: #F3363C;
            background-color: #F3363C;
            padding-bottom: 3px;
            color: #FFFFFF; /* Blue text or symbol */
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
            background: #213951;
        }


        </style>
    {{-- text --}}
    <style>
        .text-primary-pumk {
            color: #016a4b;
        }
        .fs-1 {
            font-size: 3rem !important;
        } /* h1 equivalent */
        .fs-2 {
            font-size: 2.5rem !important;
        } /* h2 equivalent */
        .fs-3 {
            font-size: 2rem !important;
        }
        .fs-4 {
            font-size: 1.75rem !important;
        }
        .fs-5 {
            font-size: 1.5rem !important;
        }
        .fs-6 {
            font-size: 1.25rem !important;
        }
        .fs-7 {
            font-size: 1rem !important;
        }
        .fs-8 {
            font-size: 0.875rem !important;
        }
        .fs-9 {
            font-size: 0.75rem !important;
        }
        .fs-10 {
            font-size: 0.625rem !important;
        } /* Smallest size */

        /* Font weight classes */
        .fw-bolder {
            font-weight: 900 !important;
        } /* Extra bold */
        .fw-bold {
            font-weight: 700 !important;
        } /* Bold */
        .fw-medium {
            font-weight: 500 !important;
        } /* Medium */
        .fw-regular {
            font-weight: 400 !important;
        } /* Regular/Normal */
        .fw-light {
            font-weight: 300 !important;
        } /* Light */
        .fw-lighter {
            font-weight: 200 !important;
        } /* Extra light */
        .fw-thin {
            font-weight: 100 !important;
        } /* Thin */
    </style>
    {{-- box --}}
    <style>
        .shadow {
        box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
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
                <div class="fs-6">
                    Penyaluran Dana PUMK
                </div>
                <div class="fw-bolder fs-3">
                    {{$lembagaPenyalurDetail->lembaga_penyaluran->nama_lembaga_penyalur}} ({{$lembagaPenyalurDetail->tahun_penyaluran}})
                </div>
            </div>
        </div>
        <div class="mt-3 border shadow px-4 py-2" style="border-radius: 10px">
            <div class="fs-6 text-primary-pumk m-3 fw-bold">
                Detail Lembaga Penyalur
            </div>
            <div class="m-3">
                {{-- vertikal table --}}
                <table class="table table-bordered">
                    <tbody>
                        @foreach ($detailLembagaPenyalur['lembagaPenyalurLabels'] as $label)
                            <tr>
                                <th class="table-secondary table-bordered text-left" style="width: 40vw; font-size: 0.9rem; backgound-color: #F0F0F4; border: 1px solid #B9B9B9">{{$label['label']}}</th>
                                <td class="table-bordered" style="font-size: 0.8rem; 1px solid #B9B9B9">{{$detailLembagaPenyalur["lembagaPenyalurData"][$label['key']]}}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
            <div class="fs-7 m-3 fw-bold">History Penyaluran</div>
            <div class="m-3">
                {{-- horizontal table --}}
                <table class="table table-hover table-fixed table-bordered">
                    <thead style="font-size: 0.9rem; background-color: #F0F0F4" class="table-secondary text-center align-middle">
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
        <div class="mt-3 border shadow px-4 py-2" style="border-radius: 10px">
            <div class="row">
                <div class="col-4">
                    <div class="fs-6 text-primary-pumk m-3 fw-bold text-center">
                        Progress Dokumentasi Penyaluran
                    </div>
                    <div class="d-flex justify-content-center align-items-center">
                        {{-- chart --}}
                        <img src="{{asset('storage/images/pdf/chart.png')}}" id="exportedImage" style="display: blok; width: 300px; height: 300px; margin-top: 20px;" />

                    </div>
                </div>
                <div class="col-8">
                    {{-- progress tracker --}}
                    <div class="p-3" style="width: 100%">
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
                                        style="z-index: -1" class="line {{($step['completed'] || $step['completed']) ? "active-line" : "" }}"
                                    ></div>

                                    @endif
                                </div>
                            @endforeach

                        </div>
                    </div>
                    <div class="my-4">
                        <div class="row d-flex flex-nowrap overflow-auto">
                            <div class="col-6">
                                <div class="card border-light shadow-sm text-center" style="height: 120px; background-color: #29639D; color: #FFFFFF; border-radius: 8px">
                                    <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                        <div class="d-flex justify-content-center align-items-center">
                                            <i class="ti-bookmark-alt"></i>
                                            <div class="font-weight-normal ml-2 fs-9" style="color: #FFFFFF">
                                                Tanggal Mulai
                                            </div>
                                        </div>
                                        <div class="font-weight-bold mb-0 py-1 fs-7 fw-bold" style="color: #FFFFFF">
                                            @php
                                                $date=$progressDokumentasiPenyaluran['tanggalMulai'] ? date_create($progressDokumentasiPenyaluran['tanggalMulai']) : null;
                                            @endphp
                                            {{$date ? date_format($date,"d F Y") : '-'}}
                                        </div>
                                        <div class="mb-0 fs-9" style="style: #FFFFFF">
                                            {{$date=$progressDokumentasiPenyaluran['tanggalMulaiBy'] ? "By ".$date=$progressDokumentasiPenyaluran['tanggalMulaiBy'] : ""}}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="card border-light shadow-sm text-center" style="height: 120px; background-color: #29639D; color: #FFFFFF; border-radius: 8px">
                                    <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                        <div class="d-flex justify-content-center align-items-center">
                                            <i class="ti-bookmark-alt"></i>
                                            <div class="font-weight-normal ml-2 fs-9" style="color: #FFFFFF">
                                                Update Terakhir
                                            </div>
                                        </div>
                                        <div class="font-weight-bold mb-0 py-1 fs-7 fw-bold" style="color: #FFFFFF">
                                            @php
                                                $date=$progressDokumentasiPenyaluran['updateTerakhir'] ? date_create($progressDokumentasiPenyaluran['updateTerakhir']) : null;
                                            @endphp
                                            {{$date ? date_format($date,"d F Y") : '-'}}
                                        </div>
                                        <div class="mb-0 fs-9" style="style: #FFFFFF">
                                            {{$date=$progressDokumentasiPenyaluran['updateTerakhirBy'] ? "By ".$date=$progressDokumentasiPenyaluran['updateTerakhirBy'] : ""}}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row d-flex flex-nowrap overflow-auto">
                            <div class="col-6">
                                <div class="card border-light shadow-sm text-center" style="height: 120px; background-color: #29639D; color: #FFFFFF; border-radius: 8px">
                                    <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                        <div class="d-flex justify-content-center align-items-center">
                                            <i class="ti-bookmark-alt"></i>
                                            <div class="font-weight-normal ml-2 fs-9" style="color: #FFFFFF">
                                                Status Terkini
                                            </div>
                                        </div>
                                        <div class="font-weight-bold mb-0 py-1 fs-7 fw-bold" style="color: #FFFFFF">
                                            {{$progressDokumentasiPenyaluran['statusTerkini'] ? $progressDokumentasiPenyaluran['statusTerkini'] : '-'}}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-6" >
                                <div class="card border-light shadow-sm text-center" style="height: 120px; background-color: #29639D; color: #FFFFFF; border-radius: 8px">
                                    <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                        <div class="d-flex justify-content-center align-items-center">
                                            <i class="ti-bookmark-alt"></i>
                                            <div class="font-weight-normal ml-2 fs-9" style="color: #FFFFFF">
                                                Tahapan Selanjutnya
                                            </div>
                                        </div>
                                        <div class="font-weight-bold mb-0 py-1 fs-7 fw-bold" style="color: #FFFFFF">
                                            {{$progressDokumentasiPenyaluran['tahapanTerkini'] ? $progressDokumentasiPenyaluran['tahapanTerkini'] : '-'}}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="page-break"></div>
        <div class="mt-3 border shadow px-4 py-2" style="border-radius: 10px">
            <div class="fs-6 text-primary-pumk m-3 fw-bold">
                Perhitungan Angsuran
            </div>
            <div class="m-3">
                {{-- vertikal table --}}
                <table class="table table-bordered text-left">
                    <tbody>
                        @foreach ($perhitunganAngsuran['perhitunganLabels'] as $label)
                            <tr>
                                <th class="table-secondary table-bordered text-left" style="width: 40vw; font-size: 0.9rem; background-color: #F0F0F4; border: 1px solid #B9B9B9">{{$label['label']}}</th>
                                <td class="table-bordered" style="font-size: 0.8rem; border: 1px solid #B9B9B9">{{($label['key'] == 'jumlah_anggaran_pumk') ? "Rp. ". number_format($perhitunganAngsuran["perhitunganData"][$label['key']],0,",",".") :$perhitunganAngsuran["perhitunganData"][$label['key']]}}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
            <div class="my-3">
                <div class="row p-3 mx-3" style="background-color: #f0f2f4">
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3" style="height: 150px; background-color: #5475D7; color: #FFFFFF; border-radius: 20px">
                            <div
                                class="watermark position-absolute top-0 start-0 w-100 h-100"
                                style="background-image: url('{{asset('images/watermark-cards/status-keterlambatan.png')}}');
                                    background-repeat: no-repeat;
                                    background-position: left top;
                                    pointer-events: none;
                                    z-index: 1;
                                "
                            ></div>
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <div class="font-weight-normal ml-2 fs-8 fw-bold" style="color: #FFFFFF">
                                        Status Keterlambatan
                                    </div>
                                </div>
                                <div class="font-weight-bold mb-0 py-1 fs-4 fw-bold" style="color: #FFFFFF">
                                    {{$perhitunganAngsuran['konklusiAngsuran']['statusKeterlambatan']}}

                                </div>
                                <div class="mb-0 fs-9">
                                    Rata-rata terlambat {{$perhitunganAngsuran['konklusiAngsuran']['rataRataKeterlambatan']}} hari
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3" style="height: 150px; background-color: #5475D7; color: #FFFFFF; border-radius: 20px">
                            <div
                                class="watermark position-absolute top-0 start-0 w-100 h-100"
                                style="background-image: url('{{asset('images/watermark-cards/total-dibayarkan.png')}}');
                                    background-repeat: no-repeat;
                                    background-position: left top;
                                    pointer-events: none;
                                    z-index: 1;
                                "
                            ></div>
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <div class="font-weight-normal ml-2 fs-8 fw-bold" style="color: #FFFFFF">
                                        Total Telah Dibayarkan
                                    </div>
                                </div>
                                <div class="font-weight-bold mb-0 py-1 fs-4 fw-bold" style="color: #FFFFFF">
                                    Rp. {{number_format($perhitunganAngsuran['konklusiAngsuran']['totalPembayaranSaatIni'],0,",",".")}}
                                </div>
                                <div class="mb-0 fs-9">
                                    @php
                                    $date=$perhitunganAngsuran['konklusiAngsuran']['tglBayarTerakhir'] ? date_create($perhitunganAngsuran['konklusiAngsuran']['tglBayarTerakhir']) : null;
                                    @endphp

                                    {{$date ? "Per ".date_format($date,"d/m/Y") : ""}}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3" style="height: 150px; background-color: #5475D7; color: #FFFFFF; border-radius: 20px">
                            <div
                                class="watermark position-absolute top-0 start-0 w-100 h-100"
                                style="background-image: url('{{asset('images/watermark-cards/persentase-pembayaran.png')}}');
                                    background-repeat: no-repeat;
                                    background-position: left top;
                                    pointer-events: none;
                                    z-index: 1;
                                "
                            ></div>
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <div class="font-weight-normal ml-2 fs-8 fw-bold" style="color: #FFFFFF">
                                        Persentase Pembayaran
                                    </div>
                                </div>
                                <div class="font-weight-bold mb-0 py-1 fs-4 fw-bold" style="color: #FFFFFF">
                                    {{$perhitunganAngsuran['konklusiAngsuran']['persentasePembayaran']}}%
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                <div class="row p-3 mx-3 my-3" style="background-color: #f0f2f4">
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3" style="height: 150px; background-color: #5475D7; color: #FFFFFF; border-radius: 20px">
                            <div
                                class="watermark position-absolute top-0 start-0 w-100 h-100"
                                style="background-image: url('{{asset('images/watermark-cards/periode-angsuran.png')}}');
                                    background-repeat: no-repeat;
                                    background-position: left top;
                                    pointer-events: none;
                                    z-index: 1;
                                "
                            ></div>
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <div class="font-weight-normal ml-2 fs-8 fw-bold" style="color: #FFFFFF">
                                        Periode Angsuran (Terbayar)
                                    </div>
                                </div>
                                <div class="font-weight-bold mb-0 py-1 fs-4 fw-bold" style="color: #FFFFFF">
                                    {{$perhitunganAngsuran['konklusiAngsuran']['periodeAngsuranTerbayar']}}
                                </div>

                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3" style="height: 150px; background-color: #5475D7; color: #FFFFFF; border-radius: 20px">
                            <div
                                class="watermark position-absolute top-0 start-0 w-100 h-100"
                                style="background-image: url('{{asset('images/watermark-cards/jadwal-pembayaran.png')}}');
                                    background-repeat: no-repeat;
                                    background-position: left top;
                                    pointer-events: none;
                                    z-index: 1;
                                "
                            ></div>
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <div class="font-weight-normal ml-2 fs-8 fw-bold" style="color: #FFFFFF">
                                        Jadwal Pembayaran Berikutnya
                                    </div>
                                </div>
                                <div class="font-weight-bold mb-0 py-1 fs-4 fw-bold" style="color: #FFFFFF">
                                    @php
                                        $date=date_create($perhitunganAngsuran['konklusiAngsuran']['jadwalPembayaranBerikutnya'])
                                    @endphp
                                    {{date_format($date,"d F Y")}}
                                </div>

                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card border-light shadow-sm text-center p-3" style="height: 150px; background-color: #F39C12; color: #FFFFFF; border-radius: 20px">
                            <div
                                class="watermark position-absolute top-0 start-0 w-100 h-100"
                                style="background-image: url('{{asset('images/watermark-cards/nilai-pembayaran.png')}}');
                                    background-repeat: no-repeat;
                                    background-position: left top;
                                    pointer-events: none;
                                    z-index: 1;
                                "
                            ></div>
                            <div class="card-body d-flex flex-column justify-content-center align-items-center">
                                <div class="d-flex justify-content-center align-items-center">
                                    <i class=""></i>
                                    <div class="font-weight-normal ml-2 fs-8 fw-bold" style="color: #FFFFFF">
                                        Nilai Pembayaran Berikutnya
                                    </div>
                                </div>
                                <div class="font-weight-bold mb-0 py-1 fs-4 fw-bold" style="color: #FFFFFF">
                                    Rp. {{number_format($perhitunganAngsuran['konklusiAngsuran']['nilaiPembayaranBerikutnya'],0,",",".")}}
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mx-3 mt-3">
                <div class="text-left fs-9 fw-bold">
                    <i>(Dalam rupiah)</i>
                </div>
            </div>
            <div class="mx-3 mb-3">
                {{-- horizontal table --}}
                <table class="table table-hover table-fixed">
                    <thead style="font-size: 0.9rem" class="table-secondary text-center align-middle">
                        <tr class="table-bordered">
                            @foreach ($perhitunganAngsuran['detailAngsuranLabels'] as $label)
                                <th class="">{{$label['header']}}</th>
                            @endforeach
                        </tr>
                    </thead>
                    <tbody style="font-size: 0.8rem">
                        @if ($lembagaPenyalurDetail?->kartu_angsuran?->jadwal_kartu_angsuran_details_pumk)
                            @foreach ($lembagaPenyalurDetail?->kartu_angsuran?->jadwal_kartu_angsuran_details_pumk ?? [] as $data)
                                <tr class="table-bordered">
                                    <td class="text-center ">{{$data->angsuran_ke}}</td>
                                    <td class="text-center ">{{$data->bulan}}</td>
                                    <td class="text-right ">{{number_format($data->bunga,0,",",".")}}</td>
                                    <td class="text-right ">{{number_format($data->pokok,0,",",".")}}</td>
                                    <td class="text-right ">{{number_format($data->nilai_angsuran_per_bulan,0,",",".")}}</td>
                                    <td class="text-center ">
                                        @if ($data->status != "pending")
                                            <div class="p-2 badge {{($data->status == "tepat waktu") ? "badge-success" : (($data->status == "terlambat") ? "badge-danger" : "badge-secondary")}}">
                                                {{$data->status}}
                                            </div>
                                        @endif
                                    </td>
                                    <td class="text-right ">{{number_format($data->jasa_admin_porsi_BUMN,0,",",".")}}</td>
                                    <td class="text-right ">{{number_format($data->jasa_admin_porsi_BAV_PMVD,0,",",".")}}</td>
                                    <td class="text-right ">{{number_format($data->total_bayar_ke_SMI,0,",",".")}}</td>
                                    <td class="text-right ">{{number_format($data->sisa_pokok,0,",",".")}}</td>
                                </tr>
                            @endforeach
                        @else
                            <tr>
                                <td colSpan="{{count($perhitunganAngsuran['detailAngsuranLabels'])}}" class="text-center my-4">
                                    Data Tidak Ditemukan
                                </td>
                            </tr>
                        @endif
                    </tbody>
                </table>
            </div>
        </div>
        <div class="mt-3 border shadow px-4 py-2" style="border-radius: 10px">
            <div class="fs-6 text-primary-pumk m-3 fw-bold">
                Covenant
            </div>
            @if($covenant['covenantData'])
            <div class="m-3">
                {{-- vertikal table --}}
                <table class="table table-bordered text-left">
                    <tbody>
                        @foreach ($covenant['covenantLabels'] as $label)
                            <tr>
                                <th class="table-secondary table-bordered text-left" style="width: 40vw; font-size: 0.9rem; background-color: #F0F0F4; border: 1px solid #B9B9B9">{{$label['label']}}</th>
                                <td class="table-bordered" style="font-size: 0.8rem; border: 1px solid #B9B9B9">{{($label['key'] == 'jumlah_anggaran_pumk') ? "Rp. ". number_format($covenant["covenantData"][$label['key']],0,",",".") :$covenant["covenantData"][$label['key']]}}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
            <div class="m-3">
                <div class="card card-rounded shadow-sm">
                    <div class="card-header bg-transparent d-flex justify-content-between align-items-center">
                        <div class="card-title font-weight-bold mb-0">
                            Reminder
                        </div>
                    </div>
                    <div class="card-body">
                        {{-- horizontal table --}}
                        <table class="table table-hover table-fixed">
                            <thead style="font-size: 0.9rem" class="table-secondary text-center align-middle">
                                <tr class="table-bordered">
                                    @foreach ($covenant['covenantReminderLabels'] as $label)
                                        <th class="">{{$label['header']}}</th>
                                    @endforeach
                                </tr>
                            </thead>
                            <tbody class="align-middle" style="font-size: 0.8rem">
                                @if ($covenant['covenantReminderData'])
                                    @foreach ($covenant['covenantReminderData'] ?? [] as $data)
                                        <tr class="table-bordered">
                                            <td class="text-left ">{{$data->nama_dokumen}}</td>
                                            <td class="text-center ">{{ $data->tanggal_jatuh_tempo ? date('d-m-Y', strtotime($data->tanggal_jatuh_tempo)) : '-' }}</td>
                                            <td class="text-center ">{{ $data->tanggal_pemenuhan ? date('d-m-Y', strtotime($data->tanggal_pemenuhan)) : '-' }}</td>
                                            <td class="text-left ">{{$data->dokumen}}</td>
                                            <td class="text-center ">
                                                @if ($data->request_status)
                                                    <div class="p-2 badge
                                                        @if ($data->request_status == "Terpenuhi")
                                                            badge-success
                                                        @elseif ($data->request_status == "Ditolak")
                                                            badge-danger
                                                        @elseif ($data->request_status == "Menunggu Persetujuan")
                                                            badge-info
                                                        @elseif ($data->request_status == "Jatuh tempo")
                                                            badge-info
                                                        @else
                                                            badge-secondary
                                                        @endif
                                                    ">
                                                        {{$data->request_status}}
                                                    </div>
                                                @else
                                                    <span class="text-muted">-</span>
                                                @endif
                                            </td>
                                            <td class="text-left ">{{$data->alasan}}</td>
                                        </tr>
                                    @endforeach
                                @else
                                    <tr>
                                        <td colSpan="{{count($perhitunganAngsuran['detailAngsuranLabels'])}}" class="text-center my-4">
                                            Data Tidak Ditemukan
                                        </td>
                                    </tr>
                                @endif
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            @else
                <div class="m-3">
                    <div class="text-center fs-8 my-4">
                        Data Tidak Ditemukan
                    </div>
                </div>
            @endif
        </div>
        <div class="footer m-3">
            Diunduh oleh {{ Auth::user()->name }} pada {{ \Carbon\Carbon::now()->format('d F Y H:i:s') }}
        </div>
    </div>
  </body>
</html>

