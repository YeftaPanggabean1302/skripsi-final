import React, { useEffect, useRef } from "react";
import { Card } from "antd";
import LogActivityList from "@/Components/List/LogActivity";
import { LogActivity } from "@/Modules/Common";
import SelectInput from "../Form/Inputs/SelectInput";

interface ILogActivityCardProps {
    title: string;
    filterOptions?: {
        value: string | number;
        label: string;
    }[];
    logs?: Pick<LogActivity, "causer_name" | "description" | "created_at">[];
    height?: string;
    style?: React.CSSProperties;
}

const LogActivityCard = ({
    title,
    filterOptions,
    logs,
    height,
    style,
}: ILogActivityCardProps) => {
    const cardRef = useRef(null);

    return (
        <Card
            ref={cardRef}
            style={{
                border: "1px solid #dadada",
                height: height || "100%",
                display: "flex",
                flexDirection: "column",
                ...style,
            }}
            headStyle={{
                borderBottom: "1.5px solid #dadada",
            }}
            title={<div>{title} Icon</div>}
            bodyStyle={{
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
            }}
        >
            {filterOptions?.length && (
                <SelectInput
                    placeholder="Filter"
                    label=""
                    error=""
                    labelCol={{ xs: 24 }}
                    options={filterOptions}
                />
            )}

            <LogActivityList logs={logs} />
        </Card>
    );
};

export default LogActivityCard;
