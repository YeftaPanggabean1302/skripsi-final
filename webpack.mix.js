const mix = require("laravel-mix");
const path = require("path");
require("laravel-mix-bundle-analyzer");

if (mix.isWatching()) {
    mix.bundleAnalyzer({
        openAnalyzer: false,
    });
}

mix.webpackConfig({
    output: {
        chunkFilename: "js/[name].js?id=[chunkhash]",
    },
    // https://webpack.js.org/configuration/devtool/
    devtool: mix.inProduction() ? false : "inline-source-map",
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "resources/js"),
        },
        extensions: ["", ".js", ".jsx", "ts", ".tsx"],
    },
    watchOptions: {
        ignored: /node_modules/,
    },
})
    .ts("resources/js/app.js", "public/js")
    .less("resources/css/app.less", "public/css", {
        lessOptions: {
            javascriptEnabled: true,
            modifyVars: {
                "primary-color": "#007AA9",
                "secondary-color": "#F5F6FF",
                "tertiary-color": "#EEEFF7",
                "semi-black": "#25233A",
                "blue-light": "#1890FF",
                "menu-item-active-bg": "#1890FF",
                "menu-item-font-size": "@font-size-lg",
                "menu-icon-size": "@heading-3-size",
                "menu-icon-margin-right": "18px",

                "table-header-bg": "#FAFAFE",
                "table-border-radius-base": "6px",
                "table-row-hover-bg": "#bae7ff",
                "blue-primary-1": "#0B3C55",
                "blue-primary-2": "#1B4A62",
                "blue-primary-3": "#255872",
                "blue-primary-4": "#007AA9",
                "blue-primary-5": "#00A0DE",
            },
        },
    });

mix.extract(['@antv'], 'js/vendor~@antv.js');
mix.extract(['quill/dist', 'react-quill'], 'js/vendor~quill.js');

mix.extract();

if (mix.inProduction()) {
    mix.version();
}
