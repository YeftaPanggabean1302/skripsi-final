import React from "react";
import { TinyLine, TinyLineConfig } from "@ant-design/plots";

const TinyLineChart = (props: TinyLineConfig) => {
    const config = {
        autoFit: false,
        smooth: true,
    };
    return <TinyLine {...config} {...props} />;
};

export default TinyLineChart;
