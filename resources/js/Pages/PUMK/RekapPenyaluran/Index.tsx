// import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useEffect, useState } from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnRekap } from "@/Modules/PUMK";
import Axios from "axios";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    const formattedColumns = TableColumnRekap.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));
    const [lembagaList, setLembagaList] = useState<any>([]);

    useEffect(() => {
        const fetchLembagaOptions = async () => {
            try {
                const response = await Axios.get(
                    `${EndPointRoutePumk.GetListLembagaPenyalur}`,
                );

                setLembagaList(response.data || []);
            } catch (error) {
                console.error("Error fetching lembaga options:", error);
            }
        };
        fetchLembagaOptions();
    }, []);

    return (
        <MainPUMK
            title="Daftar Rekap Penyaluran"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={``}
                linkDetail={`${RoutePUMK.DetailRekap}`}
                // linkMitra={`${EndPointRoutePumk.RekapListMitra}/2`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.RekapList}`}
                showYearFilter={true}
                showAllYearFilter={true}
                showStatusFilter={false}
                showStatusTerkiniFilter={true}
                showButtonAdd={false}
                toCurrencyColumn={["jumlah_anggaran_pumk"]}
                yearFormatColumn={[
                    "tahun_penyaluran",
                    "jangka_waktu_pembayaran",
                    "status_terkini",
                ]}
                showLembagaFilter={true}
                showAllLembagaFilter={true}
                lembagaList={lembagaList}
            />
        </MainPUMK>
    );
};

export default Index;
