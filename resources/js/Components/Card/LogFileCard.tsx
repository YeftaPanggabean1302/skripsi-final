import React, { useRef } from "react";
import { Card } from "antd";
import { TLogAttachment } from "@/Modules/Common";
import LoghistoryFile from "../List/LogHistoryFile";

interface ILogFileCardProps {
    title: string;
    logs?: Pick<TLogAttachment, "causer_name" | "attachment" | "created_at">[];
    height?: string;
    style?: React.CSSProperties;
}

const LogFileCard = ({ title, logs, height, style }: ILogFileCardProps) => {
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
            <LoghistoryFile logs={logs} />
        </Card>
    );
};

export default LogFileCard;
