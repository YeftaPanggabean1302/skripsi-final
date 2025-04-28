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

    <title>Export PDF Kartu Angsuran</title>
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
        .mb-2 {
        margin-bottom: 0.5rem;
        }

        .mt-3 {
        margin-top: 1rem;
        }

        .ml-3 {
        margin-left: 1rem;
        }

        .mx-3 {
        margin-left: 1rem;
        margin-right: 1rem;
        }

        .px-2 {
        padding-left: 0.75rem;
        padding-right: 0.75rem;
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

        .badge-success-pumk,
        .badge-warning-pumk,
        .badge-secondary-pumk,
        .badge-info-pumk,
        .badge-danger-pumk {
            display: inline-block;
            padding: 8px 0px;
            border: 1px solid;
            font-size: 12px;
            background: #eaffe9;
            border-radius: 8px;
            font-weight: 400;
            /* min-width: 100px; Set a fixed width */
            width: 100%;
            text-align: center; /* Center the text */
        }

        .badge-success-pumk {
            border-color: #06a656;
            color: #06a656;
        }

        .badge-warning-pumk {
            border-color: #FF9900;
            color: #FF9900;
            background: #fff8f0;
        }

        .badge-danger-pumk {
            border-color: #e7242a;
            color: #e7242a;
            background: #fff8f7;
        }

        .badge-secondary-pumk {
            border-color: #5D5E61;
            color: #5D5E61;
            background: #F9F9FC;
        }
        .badge-info-pumk {
            border-color: #439ad0;
            color: #439ad0;
            background: #e9f1fe;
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
        <div class="mt-3 border shadow px-4 py-2" style="border-radius: 10px">
            <div class="fs-6 text-primary-pumk m-3 fw-bold">
                Detil Kartu Angsuran
            </div>
            <div class="m-3">
                {{-- vertikal table --}}
                <table class="table table-bordered">
                    <tbody>
                        @foreach ($kartuAngsuranLabels as $label)
                            <tr>
                                <th
                                    class="table-secondary table-bordered text-left"
                                    style="width: 40vw; font-size: 0.9rem; backgound-color: #F0F0F4; border: 1px solid #B9B9B9"

                                >
                                    {{ $label['label'] }}
                                </th>
                                <td
                                    class="table-bordered" style="font-size: 0.8rem; 1px solid #B9B9B9"
                                >
                                    {{$kartuAngsuranData[$label['key']]}}
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>
        <div class="mt-3 border shadow px-4 py-2" style="border-radius: 10px">
            <div class="fs-7 text-primary-pumk m-3 fw-bold">
                Tabel Detail Angsuran
            </div>
            <div class="text-left fs-10 mb-2 ml-3">
                <i>(Dalam rupiah)</i>
            </div>
            <div class="m-3">
                {{-- horizontal table --}}
                <table class="table table-hover table-fixed table-bordered">
                    <thead style="font-size: 0.9rem; background-color: #F0F0F4" class="table-secondary text-center align-middle">
                        <tr>
                            @foreach ($detailKartuAngsuranLabels as $kartuAngsuranLabel)
                                <th class="table-bordered">{{$kartuAngsuranLabel['label']}}</th>

                            @endforeach
                        </tr>
                    </thead>
                    <tbody style="font-size: 0.8rem">
                        @foreach ($detailKartuAngsuranData as $detailAngsuran)
                            <tr style="background-color:{{($detailAngsuran->angsuran_ke == 0) ? '#e6fef7' : 'transparent'}} ">
                                @foreach ($detailKartuAngsuranLabels as $kartuAngsuranLabel)
                                    @php
                                        $key = $kartuAngsuranLabel['key'];
                                    @endphp
                                    @if (in_array($key, ['angsuran_ke','bulan']))
                                        <td class="table-bordered text-left">
                                            {{$detailAngsuran->$key}}
                                        </td>
                                    @else
                                        <td class="table-bordered text-right">
                                            Rp. {{number_format($detailAngsuran->$key,0,",",".")}}
                                        </td>
                                    @endif
                                @endforeach
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>
        <div class="mt-3 border shadow px-4 py-2" style="border-radius: 10px">
            <div class="fs-7 text-primary-pumk m-3 fw-bold">
                Tabel Jadwal Angsuran
            </div>
            <div class="text-left fs-10 mb-2 ml-3">
                <i>(Dalam rupiah)</i>
            </div>
            <div class="m-3">
                {{-- horizontal table --}}
                <table class="table table-hover table-fixed table-bordered">
                    <thead style="font-size: 0.9rem; background-color: #F0F0F4" class="table-secondary text-center align-middle">
                        <tr>
                            @foreach ($jadwalKartuAngsuranLabels as $jadwalKartuAngsuranLabel)
                                <th class="table-bordered">{{$jadwalKartuAngsuranLabel['label']}}</th>

                            @endforeach
                        </tr>
                    </thead>
                    <tbody style="font-size: 0.8rem">
                        @foreach ($jadwalKartuAngsuranData as $jadwalAngsuran)
                            <tr style="background-color:{{($jadwalAngsuran->angsuran_ke == 0) ? '#e6fef7' : 'transparent'}} ">
                                @foreach ($jadwalKartuAngsuranLabels as $jadwalKartuAngsuranLabel)
                                    @php
                                        $key = $jadwalKartuAngsuranLabel['key'];
                                    @endphp
                                    @if (in_array($key, ['angsuran_ke','bulan']))
                                        <td class="table-bordered text-left">
                                            {{$jadwalAngsuran->$key}}
                                        </td>

                                    @elseif($key == 'jatuh_tempo')
                                        <td class="table-bordered text-center">
                                            {{date('d/m/Y', strtotime($jadwalAngsuran->$key))}}
                                        </td>
                                    @elseif($key == 'status')
                                        <td class="table-bordered text-center" style="white-space: nowrap; min-width: 150px;">
                                            @if($jadwalAngsuran->$key == 'tepat waktu')
                                                <span class="badge badge-success-pumk px-2" style="width: 70px; display: inline-block; font-size: 9px;">
                                                    Tepat Waktu
                                                </span>
                                            @elseif($jadwalAngsuran->$key == 'terlambat')
                                                <span class="badge badge-danger-pumk px-2" style="width: 60px; display: inline-block; font-size: 9px;">
                                                    Terlambat
                                                </span>
                                            @elseif($jadwalAngsuran->$key == 'belum jatuh tempo')
                                                <span class="badge badge-secondary-pumk px-2" style="min-width: 100px; display: inline-block; font-size: 9px ">
                                                    Belum Jatuh Tempo
                                                </span>
                                            @elseif($jadwalAngsuran->$key == 'jatuh tempo')
                                                <span class="badge badge-info-pumk px-2" style="width: 80px; display: inline-block; font-size: 9px">
                                                    Jatuh Tempo
                                                </span>
                                            @endif
                                        </td>
                                    @else
                                        <td class="table-bordered text-right">
                                            Rp. {{number_format($jadwalAngsuran->$key,0,",",".")}}
                                        </td>
                                    @endif
                                @endforeach
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  </body>
</html>

