<!DOCTYPE html>
<html>

<?php
$currentUrl = parse_url(url()->current());
$path = $currentUrl['path'] ?? '';
if (empty($path)) {
    $segment = "";
} else {
    $segment = explode('/', $path);
}
?>

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <script src="{{ mix('/js/app.js') }}" defer></script>
    <script src="{{ mix('/js/vendor.js') }}" defer></script>
    <script src="{{ mix('/js/manifest.js') }}" defer></script>

    @if (!isset($segment[1]) || ($segment[1] != 'pumk' && $segment[1] != 'tjsl') || (isset($segment[2]) && $segment[2] == 'lpb-portal'))

        <link href="{{ mix('/css/app.css') }}" rel="stylesheet" />
    @endif

    @if (isset($segment[1]) && ($segment[1] == 'pumk' || $segment[1] == 'tjsl'))
        <meta name="last_activity" content="{{ session()->has('lastActivityTime') ? session('lastActivityTime') : 1 }}">

        {{-- Commented and move the configuration on app.js for fix sometimes the css not reload properly --}}

        <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/bootstrap/dist/css/bootstrap.min.css') }}">
        <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/font-awesome/css/font-awesome.min.css') }}">
        <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/themify-icons/css/themify-icons.css') }}">
        <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/flag-icon-css/css/flag-icon.min.css') }}">
        <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/selectFX/css/cs-skin-elastic.css') }}">
        <link rel="stylesheet" href="{{ asset('pumk_resource/vendors/jqvmap/dist/jqvmap.min.css') }}">

        @if ($segment[1] == 'pumk')
            <link rel="stylesheet" href="{{ asset('pumk_resource/assets/css/style-pumk.css') }}">
        @endif

        @if ($segment[1] == 'tjsl' && (!isset($segment[2]) || $segment[2] != 'lpb-portal'))
            <link rel="stylesheet" href="{{ asset('pumk_resource/assets/css/style-tjsl.css') }}">
        @endif

        {{-- <link href='https://fonts.googleapis.com/css?family=Open+Sans:400,600,700,800' rel='stylesheet' type='text/css'> --}}
        <link href='https://fonts.googleapis.com/css?family=Poppins' type="text/css">

        <script src="{{ asset('pumk_resource/vendors/jquery/dist/jquery.min.js') }}"></script>
        <script src="{{ asset('pumk_resource/vendors/popper.js/dist/umd/popper.min.js') }}"></script>
        <script src="{{ asset('pumk_resource/vendors/bootstrap/dist/js/bootstrap.min.js') }}"></script>

        <script>
            // check session expired
            var lastActivityTime = {{ session()->has('lastActivityTime') ? session('lastActivityTime') : 1 }};

            if (lastActivityTime != null) {
                function checkSession() {
                    console.log("reset..");

                    location.reload();
                }
                setInterval(checkSession, {{ config('expired.session.auto_logout_second') * 1000 }});
            }
        </script>
    @endif

    @inertiaHead
</head>

<body>
    @inertia
</body>

</html>
