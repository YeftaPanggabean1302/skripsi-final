import React from "react";
import { Bar, BarConfig } from "@ant-design/plots";

const GroupBarChart = (props: BarConfig) => {
    return <Bar {...props} style={{ width: "623px" }} />;
};

export default GroupBarChart;
