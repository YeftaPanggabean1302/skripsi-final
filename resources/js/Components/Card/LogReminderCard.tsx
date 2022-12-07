import React, { useRef } from "react";
import { Card } from "antd";
import { LogReminder } from "@/Modules/Common";
import SelectInput from "../Form/Inputs/SelectInput";
import LogReminderList from "../List/LogReminder";

interface ILogReminderCardProps {
    title: string;
    filterOptions?: {
        value: string | number;
        label: string;
    }[];
    logs?: LogReminder[];
    height?: string;
    style?: React.CSSProperties;
}

const LogReminderCard = ({
    title,
    filterOptions,
    logs,
    height,
    style,
}: ILogReminderCardProps) => {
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
            title={title}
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

            <LogReminderList logs={logs} />
        </Card>
    );
};

export default LogReminderCard;
