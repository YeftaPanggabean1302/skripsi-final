import { TableColumnsType } from "antd";
import React from "react";

import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";

import {
    TableColumn,
    TDataLocation,
    TPropsLocations,
} from "@/Modules/Locations/index";
import SelectFilter from "@/Components/Form/Inputs/SelectFilter";
import MainContent from "@/Components/Container/MainContent";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsLocations): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable, filters } =
        useTableFilter<TDataLocation>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleRegionSearch = (text: string) => {
        return setQueryParams({ page: "1", region: text });
    };

    const handleProvinsiSearch = (text: string) => {
        return setQueryParams({ page: "1", provinsi: text });
    };

    const columns: TableColumnsType<TDataLocation> = React.useMemo(
        () => TableColumn,
        [],
    );

    const isHasPermissionCreateLocation = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahWilayah,
    );

    return (
        <Main title="Daftar Wilayah">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Wilayah", href: Route.Locations },
                ]}
            >
                <DataTable
                    loading={false}
                    columns={columns}
                    data={data}
                    enableRowSelection={false}
                    filters={{
                        handleSearch,
                    }}
                    actions={{
                        ...(isHasPermissionCreateLocation && {
                            createDataLink: Route.CreateLocation,
                            createDataText: "Tambah Wilayah",
                        }),
                        hideFilter: true,
                    }}
                    handleTableChange={implementFilterTable}
                    extra={
                        <>
                            <SelectFilter
                                filterText="Region"
                                allowClear={true}
                                value={filters.region}
                                onChange={handleRegionSearch}
                                options={props.region_options.map((region) => ({
                                    label: region,
                                    value: region,
                                }))}
                                onClear={() => {
                                    setQueryParams({
                                        region: null,
                                    });
                                }}
                            />
                            <SelectFilter
                                filterText="Provinsi"
                                allowClear={true}
                                value={filters.province}
                                onChange={handleProvinsiSearch}
                                options={props.province_options}
                                onClear={() => {
                                    setQueryParams({
                                        province: null,
                                    });
                                }}
                            />
                        </>
                    }
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
