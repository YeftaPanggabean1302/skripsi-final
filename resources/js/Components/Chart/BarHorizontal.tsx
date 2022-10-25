import React from "react";
import { Bar, BarConfig } from "@ant-design/plots";

const BarHorizontalChart = (props: BarConfig) => {
    const config = {
        minBarWidth: 20,
        maxBarWidth: 20,
    };
    return <Bar {...config} {...props} />;
};

export default BarHorizontalChart;
