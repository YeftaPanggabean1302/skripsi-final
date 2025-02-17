import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import SimulasiButton from "@/Components/PUMK/Components/Buttons/KalkulatorEkonomi/SimulasiButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import FormKalkulatorDetail from "@/Components/PUMK/Components/Forms/Kalkulator/FormKalkulatorDetail";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";

interface DetailProps {
    status: string;
    id: number;
    nama_lembaga_penyalur: string;
    id_lembaga_penyalur: number;
    tanggal: string;
    tahun_penyaluran: string;
}

const Detail = () => {
    const { props } = usePage();

    const forms = props.forms as DetailProps;

    const kalkulator = props.kalkulator;

    const [formState, setFormState] = useState({
        kalkulator: {},
    });

    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            kalkulator: kalkulator,
        }));
    }, [kalkulator]);

    return (
        <MainPUMK
            header="Kalkulator Ekonomi"
            title="Daftar Kalkulator Ekonomi"
            secondTitle="Lihat Detail Kalkulator Ekonomi"
            titleLinks={[`${RoutePUMK.Kalkulator}`]}
        >
            <DetailPUMK>
                <div className="col-10">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Kalkulator : </label>
                        {forms.status == "draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft Kalkulator
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Kalkulator Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        <SimulasiButton
                            label={" Perhitungan"}
                            addClass="ml-2"
                            url={`${RoutePUMK.KalkulatorSimulasi}/${forms.id_lembaga_penyalur}`}
                        ></SimulasiButton>

                        {PermissionCheck([
                            PermissionPUMK.pumkKalkulatorEkonomiEdit.toString(),
                        ]) && (
                            <EditButton
                                label={" Kalkulator Ekonomi"}
                                addClass="ml-2"
                                url={`${RoutePUMK.KalkulatorEdit}/${forms.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkKalkulatorEkonomiDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.KalkulatorDelete}/${forms.id}`}
                                redirectUrl={`${RoutePUMK.Kalkulator}`}
                            />
                        )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader addClass="mt-3">
                            <div className="col-6">
                                <div className="form-group row">
                                    <div className="col-6">
                                        <label>
                                            <strong>
                                                Nama Lembaga Penyalur
                                            </strong>
                                        </label>
                                    </div>
                                    <div className="col-6">
                                        <label>
                                            {forms.nama_lembaga_penyalur}
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6">
                                        <label>
                                            <strong>
                                                Tahun Penyaluran PUMK
                                            </strong>
                                        </label>
                                    </div>
                                    <div className="col-6">
                                        <label>{forms.tahun_penyaluran}</label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6">
                                        <label>
                                            <strong>
                                                Tanggal Laporan Keuangan
                                            </strong>
                                        </label>
                                    </div>
                                    <div className="col-6">
                                        <label>{forms.tanggal}</label>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12">
                                <FormKalkulatorDetail formState={formState} />
                            </div>
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Kalkulator Ekonomi"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.KalkulatorGetHistory}/${forms.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
