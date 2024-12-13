import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import DoughnutProgress from "@/Components/PUMK/Components/ChartAno/DoughnutProgress";
import InfoBoxes from "@/Components/PUMK/Components/ChartAno/InfoBoxes";
import ProgressTracker from "@/Components/PUMK/Components/ChartAno/ProgressTracker";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import Table from "@/Components/PUMK/Components/TableAno/KartuAngsuran/Table";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import {
    TableColumnDetailAngsuran,
    TableColumnJadwalAngsuran,
    TableColumnMitraBinaan,
    TableColumnMitraBinaanDetail,
    TableLembagaPenyalurDetail,
} from "@/Modules/PUMK";
import { toCurrency } from "@/Utils/utils";
import { log } from "logrocket";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id_kartu_angsuran: number;
        tahun_penyaluran: string;
        nama_lembaga_penyalur: string;
        suku_bunga: string;
        jumlah_anggaran_pumk: string;
        jangka_waktu_pembayaran: string;
        angsuran: string;
        grace_periode: string;
        total_bayar_ke_SMI: string;
        deleteable: boolean;
    };
}

const Detail = ({ details }: DetailProps) => {
    // console.log(details);
    const steps = [
        { label: "Assessment", completed: true, active: false },
        { label: "Memo Penyaluran", completed: true, active: false },
        { label: "PKS", completed: false, active: true },
        { label: "Verifikasi", completed: false, active: false },
        { label: "FPKK", completed: false, active: false },
        { label: "SPM / PUM", completed: false, active: false },
      ];

    return (
        <MainPUMK
            title="Rekap Penyaluran"
            secondTitle="Detail Rekap Penyaluran"
        >
            <div className="col-12">
                <div className="col-12 mt-3">
                    <CardNoHeader addClass="mt-3">
                        <h2>Progress Dokumentasi Penyaluran</h2>
                        <DoughnutProgress percentage={75} label="Progress" />    
                        <div style={{ padding: "24px" }}>
                            <ProgressTracker steps={steps} />
                        </div>  
                        <InfoBoxes/>
                    </CardNoHeader>
                </div>
            </div>
        </MainPUMK>
    );
};

export default Detail;
