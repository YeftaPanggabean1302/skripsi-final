import { InertiaApp } from "@inertiajs/inertia-react";
import { InertiaProgress } from "@inertiajs/progress";
import React from "react";
import { render } from "react-dom";
import "moment/locale/id";
import "../css/app.less";

import "@fontsource/poppins"; // Defaults to weight 400
import "@fontsource/poppins/400.css"; // Specify weight
import "@fontsource/poppins/400-italic.css"; // Specify weight and stylep
import { Inertia } from "@inertiajs/inertia";

const app = document.getElementById("app");

InertiaProgress.init({
    // The delay after which the progress bar will
    // appear during navigation, in milliseconds.
    delay: 100,
    color: "#f39c12",
    showSpinner: true,
});


// Commented first for second plant fix the theme PUMK
// Function to load assets dynamically
const loadAssets = (theme) => {
    const assetLinks = {
        pumk: [
            "pumk_resource/vendors/bootstrap/dist/css/bootstrap.min.css",
            "pumk_resource/vendors/font-awesome/css/font-awesome.min.css",
            "pumk_resource/vendors/themify-icons/css/themify-icons.css",
            "pumk_resource/vendors/flag-icon-css/css/flag-icon.min.css",
            "pumk_resource/vendors/selectFX/css/cs-skin-elastic.css",
            "pumk_resource/vendors/jqvmap/dist/jqvmap.min.css",
            "pumk_resource/assets/css/style.css",
        ],
        // Add more themes here if needed
    };

    const assetScripts = {
        pumk: [
            "pumk_resource/vendors/jquery/dist/jquery.min.js",
            "pumk_resource/vendors/popper.js/dist/umd/popper.min.js",
            "pumk_resource/vendors/bootstrap/dist/js/bootstrap.min.js",
        ],
    };

    const origin = window.location.origin;

    // Load CSS
    if (assetLinks[theme]) {
        assetLinks[theme].forEach((link) => {
            const linkElement = document.createElement("link");
            linkElement.rel = "stylesheet";
            linkElement.href = `${origin}/${link}`;
            document.head.appendChild(linkElement);
        });
    }

    // Load JS
    if (assetScripts[theme]) {
        assetScripts[theme].forEach((src) => {
            const scriptElement = document.createElement("script");
            scriptElement.src = `${origin}/${src}`;
            scriptElement.async = true;
            document.body.appendChild(scriptElement);
        });
    }
};

// Listen for Inertia navigation events
// Inertia.on('navigate', (event) => {
//     const segment = window.location.pathname.split('/')[1];

//     // Clear previous assets if necessary
//     // You might want to implement a function to remove previously loaded assets

//     if (segment === 'pumk') {
//         loadAssets('pumk');
//     } else {
//         // Optionally load default assets or do nothing
//         // loadDefaultAssets();
//     }
// });

render(
    <InertiaApp
        initialPage={JSON.parse(app.dataset.page)}
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        resolveComponent={async (name) =>
            (await import(`./Pages/${name}`)).default
        }
    />,
    app,
);
