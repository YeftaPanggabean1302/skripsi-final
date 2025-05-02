import React, { useEffect, useState } from "react";
import axios from "axios";
import "../LogHistoryAno/style.css";
import ChevronRightIcon from "../../Icons/chevron-right";
import ChevronDownIcon from "../../Icons/chevron-down";
import Circle from "../../Icons/circle";
import { formatDateTimeID } from "@/Utils/utilsPumk";

interface LogEntry {
    header: string;
    message: string;
    apiEndpoint: string;
}

const WorkLogHistory = ({ header, message, apiEndpoint }: LogEntry) => {
    const [logs, setLogs] = useState<any[]>([]);
    // const [isCollapsed, setIsCollapsed] = useState(false);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const response = await axios.get(apiEndpoint);
                setLogs(response.data.data);
            } catch (error) {
                console.error("Error fetching logs:", error);
            }
        };

        fetchLogs();
    }, []);

    // const toggleCollapse = () => {
    //     setIsCollapsed(!isCollapsed);
    // };

    return (
        <div className="card h-100 workflow">
            <div className="d-flex flex-column">
                <div id="accordion" className="accordion-container flex-grow-1">
                    <div>
                        <div className="border-bottom" id="headingOne">
                            {/* <button
                                className="btn bg-white d-flex align-items-center justify-content-between align-items-center"
                                data-toggle="collapse"
                                data-target="#collapseOne"
                                onClick={toggleCollapse}
                                aria-expanded={!isCollapsed}
                                aria-controls="collapseOne"
                            > */}
                            <div className="text-center m-3">
                                <p className="mb-0 fs-8 color-black">
                                    <strong>Workflow / Log Masukan</strong>
                                </p>
                                <p className="fs-8 color-black">
                                    <strong>{header}</strong>
                                </p>
                            </div>
                            <div className="ml-4 text-right font-weight-800">
                                <strong>
                                    {/* {isCollapsed ? (
                                    <ChevronRightIcon />
                                    ) : (
                                            <ChevronDownIcon />
                                        )} */}
                                </strong>
                            </div>
                            {/* </button> */}
                        </div>
                        <div
                            id="collapseOne"
                            // className={`collapse ${!isCollapsed ? "show" : ""}`}
                            className="collapse show"
                            aria-labelledby="headingOne"
                            data-parent="#accordion"
                        >
                            <div
                                className="card-body px-0"
                                style={{
                                    minHeight: "80vh",
                                    maxHeight: "80vh",
                                    overflowY: "auto",
                                }}
                                // style={{ height: "inherit", overflowY: "auto" }}
                            >
                                {logs?.length > 0 ? (
                                    logs?.map((log, index) => {
                                        const formattedTimestamp =
                                            formatDateTimeID(
                                                log.modified_at
                                                    ? log.modified_at
                                                    : log.created_at,
                                            );

                                        return (
                                            <>
                                                <div
                                                    key={index}
                                                    className="d-flex px-3"
                                                >
                                                    <div className="mr-2 text-primary">
                                                        <Circle />
                                                    </div>
                                                    <div>
                                                        <p
                                                            className="text-primary mb-0"
                                                            style={{
                                                                fontSize:
                                                                    "0.7rem",
                                                            }}
                                                        >
                                                            {" "}
                                                            <strong>
                                                                Super Admin{" "}
                                                                <span className="text-dark">
                                                                    {
                                                                        formattedTimestamp
                                                                    }
                                                                </span>{" "}
                                                            </strong>{" "}
                                                        </p>
                                                        <p
                                                            className="mt-0 color-black"
                                                            style={{
                                                                fontSize:
                                                                    "0.7rem",
                                                            }}
                                                        >
                                                            {" "}
                                                            {log.actions} pada
                                                            modul{" "}
                                                            {log.modules
                                                                .split("_")
                                                                .map(
                                                                    (word) =>
                                                                        word
                                                                            .charAt(
                                                                                0,
                                                                            )
                                                                            .toUpperCase() +
                                                                        word.slice(
                                                                            1,
                                                                        ),
                                                                )
                                                                .join(" ")}{" "}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div
                                                    className="mb-2"
                                                    style={{
                                                        border: "1px solid #dee2e6",
                                                        width: "100%",
                                                    }}
                                                ></div>
                                            </>
                                        );
                                    })
                                ) : (
                                    <p>No logs available</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* <div className="">
                        <div className="card-header" id="headingTwo">
                            <h5 className="mb-0">
                                <button
                                    className="btn btn-link collapsed"
                                    data-toggle="collapse"
                                    data-target="#collapseTwo"
                                    aria-expanded="false"
                                    aria-controls="collapseTwo"
                                >
                                    Log History
                                </button>
                            </h5>
                        </div>
                        <div
                            id="collapseTwo"
                            className="collapse"
                            aria-labelledby="headingTwo"
                            data-parent="#accordion"
                        >
                            <div className="card-body">
                                Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid.
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default WorkLogHistory;
