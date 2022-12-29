import { InertiaApp } from "@inertiajs/inertia-react";
import { InertiaProgress } from "@inertiajs/progress";
import React from "react";
import { render } from "react-dom";
import "moment/locale/id";
import "../css/app.less";
import LogRocket from "logrocket";
import setupLogRocketReact from "logrocket-react";

LogRocket.init("ojccqg/smi-tjsl-staging");
setupLogRocketReact(LogRocket);

const app = document.getElementById("app");

InertiaProgress.init({
    // The delay after which the progress bar will
    // appear during navigation, in milliseconds.
    delay: 100,
});

render(
    <InertiaApp
        initialPage={JSON.parse(app.dataset.page)}
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        resolveComponent={(name) => require(`./Pages/${name}`).default}
    />,
    app,
);
