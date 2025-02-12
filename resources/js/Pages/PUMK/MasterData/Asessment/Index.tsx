import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnAssessment } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import Table from "@/Components/PUMK/Components/Table/Main/Table";

const Index = () => {
    return (
        <MainPUMK
            header="Assessment"
            title="Daftar Assessment"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateAsessment}`}
                linkDetail={`${RoutePUMK.DetailAssessment}`}
                columns={TableColumnAssessment}
                apiEndpoint={`${EndPointRoutePumk.AssessmentList}`}
                toCurrencyColumn={["jumlah_anggaran"]}
                yearFormatColumn={["tahun_penyaluran"]}
                dateFormatColumn={["tanggal_assessment"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkAssessmentCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
