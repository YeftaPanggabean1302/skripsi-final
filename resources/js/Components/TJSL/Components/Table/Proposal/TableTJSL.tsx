import React, { useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import { YearList } from "@/Enums/YearList";
import { StatusList, StatusListProposal } from "@/Enums/StatusList";
import FilterBox from "../../Inputs/FilterBox";
import Table from "../Main/Table";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";

interface TableProps {
    linkAdd: string;
    apiModalEndpoint?: string;
    linkDetail: string;
    columns: { header: string; accessorKey: string }[];
    showYearFilter?: boolean;
    showStatusFilter?: boolean;
    showButtonAdd?: boolean;
    showSearch?: boolean;
    toCurrencyColumn?: string[];
    dateFormatColumn?: string[];
    yearFormatColumn?: string[];
    addClassCard?: string;
    addClassTable?: string;
    isPagination?: boolean;
    // Add optional render props for tab content
    renderAssignedTask?: () => React.ReactNode;
    renderAllTask?: () => React.ReactNode;
}

const TableTJSL = ({
    linkAdd,
    columns,
    showSearch = true,
    showYearFilter = true,
    showStatusFilter = true,
    showButtonAdd = true,
    renderAssignedTask,
    renderAllTask,
}: TableProps) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [statusFilter, setStatusFilter] = useState<string | number>("");
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState(null);
    const [activeTab, setActiveTab] = useState<"assignedtask" | "alltask">(
        "assignedtask",
    );

    // Helper for tab content
    const renderTabContent = () => {
        if (activeTab === "assignedtask") {
            return renderAssignedTask ? (
                renderAssignedTask()
            ) : (
                <div>Belum ada data Assigned Task.</div>
            );
        }
        if (activeTab === "alltask") {
            return renderAllTask ? (
                renderAllTask()
            ) : (
                <div>Belum ada data All Task.</div>
            );
        }
        return null;
    };

    return (
        <>
            {/* Filters */}
            <div className="search-container">
                <div className={`col-4 ${showSearch ? "search-bar fs-9" : ""}`}>
                    {showSearch && (
                        <>
                            <span className="search-icon">
                                <i
                                    className="fa fa-search"
                                    aria-hidden="true"
                                ></i>
                            </span>
                            <input
                                type="text"
                                className="fs-9"
                                placeholder="Pencarian data ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </>
                    )}
                </div>
                <div className="col-8 filter-options d-flex flex-row-reverse align-items-center">
                    {showButtonAdd && (
                        <Link href={linkAdd}>
                            <button
                                type="button"
                                className="btn btn-outline-primary-tjsl fs-9"
                                style={{
                                    margin: "0.3em",
                                    borderRadius: "8px",
                                    fontSize: "14px",
                                    padding: "0.56em",
                                }}
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 18 18"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M9 0.875C7.39303 0.875 5.82214 1.35152 4.486 2.24431C3.14985 3.1371 2.10844 4.40605 1.49348 5.8907C0.87852 7.37535 0.717618 9.00901 1.03112 10.5851C1.34463 12.1612 2.11846 13.6089 3.25476 14.7452C4.39106 15.8815 5.8388 16.6554 7.4149 16.9689C8.99099 17.2824 10.6247 17.1215 12.1093 16.5065C13.594 15.8916 14.8629 14.8502 15.7557 13.514C16.6485 12.1779 17.125 10.607 17.125 9C17.1227 6.84581 16.266 4.78051 14.7427 3.25727C13.2195 1.73403 11.1542 0.877275 9 0.875ZM9 15.875C7.64026 15.875 6.31105 15.4718 5.18046 14.7164C4.04987 13.9609 3.16868 12.8872 2.64833 11.6309C2.12798 10.3747 1.99183 8.99237 2.2571 7.65875C2.52238 6.32513 3.17716 5.10013 4.13864 4.13864C5.10013 3.17716 6.32514 2.52237 7.65876 2.2571C8.99238 1.99183 10.3747 2.12798 11.631 2.64833C12.8872 3.16868 13.9609 4.04987 14.7164 5.18045C15.4718 6.31104 15.875 7.64025 15.875 9C15.8729 10.8227 15.1479 12.5702 13.8591 13.8591C12.5702 15.1479 10.8227 15.8729 9 15.875ZM12.75 9C12.75 9.16576 12.6842 9.32473 12.5669 9.44194C12.4497 9.55915 12.2908 9.625 12.125 9.625H9.625V12.125C9.625 12.2908 9.55916 12.4497 9.44195 12.5669C9.32474 12.6842 9.16576 12.75 9 12.75C8.83424 12.75 8.67527 12.6842 8.55806 12.5669C8.44085 12.4497 8.375 12.2908 8.375 12.125V9.625H5.875C5.70924 9.625 5.55027 9.55915 5.43306 9.44194C5.31585 9.32473 5.25 9.16576 5.25 9C5.25 8.83424 5.31585 8.67527 5.43306 8.55806C5.55027 8.44085 5.70924 8.375 5.875 8.375H8.375V5.875C8.375 5.70924 8.44085 5.55027 8.55806 5.43306C8.67527 5.31585 8.83424 5.25 9 5.25C9.16576 5.25 9.32474 5.31585 9.44195 5.43306C9.55916 5.55027 9.625 5.70924 9.625 5.875V8.375H12.125C12.2908 8.375 12.4497 8.44085 12.5669 8.55806C12.6842 8.67527 12.75 8.83424 12.75 9Z"
                                        fill="#016A4B"
                                    />
                                </svg>{" "}
                                Tambah Baru
                            </button>
                        </Link>
                    )}

                    {showYearFilter && (
                        <FilterBox
                            items={YearList}
                            onChange={setYearFilter}
                            defaultValue={yearFilter}
                            placeholderOptions={"Tahun"}
                            selectAll={true}
                            addStyle={{
                                fontSize: "0.9rem",
                                minWidth: "fit-content",
                            }}
                        />
                    )}

                    {showStatusFilter && (
                        <FilterBox
                            items={StatusListProposal}
                            onChange={setStatusFilter}
                            defaultValue={statusFilter}
                            placeholderOptions={"Status"}
                            selectAll={true}
                            addStyle={{
                                fontSize: "0.9rem",
                                minWidth: "fit-content",
                            }}
                        />
                    )}
                </div>
            </div>

            {/* Shows Table */}
            <div className="card card-border shadow mt-3">
                <div className="custom-tabs-tjsl">
                    <ul
                        className="nav nav-tabs"
                        style={{ overflow: "unset" }}
                        role="tablist"
                    >
                        <li className="nav-item">
                            <a
                                className={`nav-link ${
                                    activeTab === "assignedtask"
                                        ? "active show font-weight-bold"
                                        : "not-active"
                                }`}
                                id="assignedtask-tab"
                                type="button"
                                role="tab"
                                aria-controls="assignedtask"
                                aria-selected={activeTab === "assignedtask"}
                                onClick={() => setActiveTab("assignedtask")}
                            >
                                Assigned Task
                            </a>
                        </li>
                        <li className="nav-item">
                            <a
                                className={`nav-link ${
                                    activeTab === "alltask"
                                        ? "active show font-weight-bold"
                                        : "not-active"
                                }`}
                                id="alltask-tab"
                                type="button"
                                role="tab"
                                aria-controls="alltask"
                                aria-selected={activeTab === "alltask"}
                                onClick={() => setActiveTab("alltask")}
                            >
                                All Task
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content" style={{ height: "550px" }}>
                        <div
                            className={`tab-pane fade ${
                                activeTab === "assignedtask"
                                    ? "active show"
                                    : ""
                            }`}
                            id="assignedtask"
                            role="tabpanel"
                            aria-labelledby="assignedtask-tab"
                        >
                            <Table
                                columns={columns}
                                apiEndpoint={
                                    EndPointRouteTJSL.ProposalListMyTask
                                }
                                linkDetail={RouteTJSL.DetailProposal}
                                toCurrencyColumn={[""]}
                                dateFormatColumn={[""]}
                                yearFormatColumn={[""]}
                                sorting={true}
                                sortColumn={sortColumn}
                                sortOrder={sortOrder}
                                setSortColumn={setSortColumn}
                                setSortOrder={setSortOrder}
                                minHeight="550px" // Set a smaller minHeight for tab-pane
                                // --- Pass filter values ---
                                searchTerm={searchTerm}
                                yearFilter={yearFilter}
                                statusFilter={statusFilter}
                                showYearFilter={showYearFilter}
                                showStatusFilter={showStatusFilter}
                            />
                        </div>
                        <div
                            className={`tab-pane fade ${
                                activeTab === "alltask" ? "active show" : ""
                            }`}
                            id="alltask"
                            role="tabpanel"
                            aria-labelledby="alltask-tab"
                        >
                            <Table
                                columns={columns}
                                apiEndpoint={
                                    EndPointRouteTJSL.ProposalListAllTask
                                }
                                linkDetail={RouteTJSL.DetailProposal}
                                toCurrencyColumn={[""]}
                                dateFormatColumn={[""]}
                                yearFormatColumn={[""]}
                                sorting={true}
                                sortColumn={sortColumn}
                                sortOrder={sortOrder}
                                setSortColumn={setSortColumn}
                                setSortOrder={setSortOrder}
                                minHeight="550px" // Set a smaller minHeight for tab-pane
                                // --- Pass filter values ---
                                searchTerm={searchTerm}
                                yearFilter={yearFilter}
                                statusFilter={statusFilter}
                                showYearFilter={showYearFilter}
                                showStatusFilter={showStatusFilter}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TableTJSL;
