const mix = require("laravel-mix");

mix
    .webpackConfig({
        devtool: 'inline-source-map'
    }).ts("resources/js/app.js", "public/js").less(
        "resources/css/app.less",
        "public/css",
        {
            lessOptions: {
                javascriptEnabled: true,
                modifyVars: {
                    "primary-color": "#01048A",

                    "menu-item-active-bg": "#01048A",
                    "menu-highlight-color": "#ffffff",
                    "menu-item-active-border-width": 0,
                    "menu-item-font-size": "@font-size-lg",
                    "menu-icon-size": "@heading-3-size",
                    "menu-icon-margin-right": "18px",

                    "table-header-bg": "#FAFAFE",
                    "table-border-radius-base": "6px",
                    "table-row-hover-bg": "#E9E9FF",
                },
            },
        }
    );
