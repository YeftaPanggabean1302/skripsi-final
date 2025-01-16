import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useEffect, useState } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnFPKK } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK title="FPKK" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateFPKK}`}
                linkDetail={`${RoutePUMK.DetailFPKK}`}
                columns={TableColumnFPKK}
                apiEndpoint={`${EndPointRoutePumk.FPKKList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                dateFormatColumn={["tanggal_fpkk"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkFpkkCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
