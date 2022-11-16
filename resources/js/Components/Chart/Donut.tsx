import React from "react";
import { Pie, PieConfig } from "@ant-design/plots";

const DonutChart = (props: PieConfig) => {
    const config = {
        appendPadding: 10,
        radius: 1,
        innerRadius: 0.64,
        statistic: undefined,
    };

    return <Pie {...config} legend={false} {...props} />;
};

export default DonutChart;
