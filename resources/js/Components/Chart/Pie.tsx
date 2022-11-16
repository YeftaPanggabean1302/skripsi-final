import React from "react";
import { Pie, PieConfig } from "@ant-design/plots";

const PieChart = (props: PieConfig) => {
    const config = {
        appendPadding: 10,
        radius: 0.75,
    };
    return <Pie {...config} legend={false} {...props} />;
};

export default PieChart;
