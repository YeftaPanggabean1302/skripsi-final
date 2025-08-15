import React, { useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import { YearList } from "@/Enums/YearList";
import { StatusList } from "@/Enums/StatusList";
import InputForm from "../../Forms/InputForms";
import FilterBox from "../../Inputs/FilterBox";
import Select from "react-dropdown-select";
import TableMain from "./TableMain";

interface TableProps {
    apiModalEndpoint?: string;
    linkDetail: string;
    columns: { header: string; accessorKey: string }[];
    apiEndpoint: string;
    showYearFilter?: boolean;
    showStatusFilter?: boolean;
    showButtonAdd?: boolean;
    showSearch?: boolean;
    showRangedDateFilter?: boolean;
    showAllLembagaFilter?: boolean;
    toCurrencyColumn?: string[];
    replaceBrower?: boolean;
    dateFormatColumn?: string[];
    yearFormatColumn?: string[];
    lembagaList?: [];
    addClassCard?: string;
    addClassTable?: string;
    isPagination?: boolean;
    showLembagaFilter?: boolean;
    textNoWrapDot?: string[];
    onActionClick?: (row: any) => void;
}

const TableDetailView = ({
    columns,
    apiEndpoint,
    apiModalEndpoint,
    linkDetail,
    showSearch = true,
    showYearFilter = true,
    showStatusFilter = true,
    showButtonAdd = true,
    showRangedDateFilter = false,
    showLembagaFilter = false,
    showAllLembagaFilter = false,
    toCurrencyColumn = [],
    dateFormatColumn = [],
    lembagaList = [],
    yearFormatColumn = [],
    addClassTable = "",
    isPagination = true,
    textNoWrapDot = [],
    onActionClick,
}: TableProps) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [statusFilter, setStatusFilter] = useState<string | number>("");
    const [startDate, setStartDate] = useState<string | number>("");
    const [endDate, setEndDate] = useState<string | number>("");
    const [sortColumn, setSortColumn] = useState<string | null>("id");
    const [sortOrder, setSortOrder] = useState(null);
    const [lembagaFilter, setLembagaFilter] = useState<any>([]);
    const [loading, setLoading] = useState(false);
    const allLembaga = [{ value: "", label: "Semua Lembaga Penyalur" }];

    return (
        <>
            {/* Table */}
            <TableMain
                columns={columns}
                apiEndpoint={apiEndpoint}
                apiModalEndpoint={apiModalEndpoint}
                linkDetail={linkDetail}
                toCurrencyColumn={toCurrencyColumn}
                dateFormatColumn={dateFormatColumn}
                yearFormatColumn={yearFormatColumn}
                addClassTable={addClassTable}
                isPagination={isPagination}
                searchTerm={searchTerm}
                yearFilter={yearFilter}
                statusFilter={statusFilter}
                startDate={startDate}
                endDate={endDate}
                sorting={false}
                sortColumn={sortColumn}
                sortOrder={sortOrder}
                setSortColumn={setSortColumn}
                setSortOrder={setSortOrder}
                showYearFilter={showYearFilter}
                showStatusFilter={showStatusFilter}
                modules="covenant_reminder"
                textNoWrapDot={textNoWrapDot}
                onActionClick={onActionClick}
            />
        </>
    );
};

export default TableDetailView;
