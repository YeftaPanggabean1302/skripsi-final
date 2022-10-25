import React from "react";
import { Progress, ProgressConfig } from "@ant-design/plots";

const ProgressChart = ({ percent, ...rest }: ProgressConfig) => {
    const config: ProgressConfig = {
        height: 20,
        width: 300,
        autoFit: false,
        barWidthRatio: 0.5,
        percent: percent,
        color: ["#5B8FF9", "#E8EDF3"],
    };

    return <Progress {...config} {...rest} />;
};

export default ProgressChart;
