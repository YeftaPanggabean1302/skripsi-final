import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { usePage } from "@inertiajs/inertia-react";
import React from "react";

interface AssessmentDetails {
    id: number;
    nama_file_assessment: string;
    tahun_penyaluran: string;
}

interface DetailProps {
    assessment: AssessmentDetails;
    status: string;
    id: number;
    nama_file_pks: string;
    nomor_pks: string;
    nama_pks: string;
    tanggal_pks: string;
    nama_pihak_kedua: string;
    nomor_pks_pihak_kedua: string;
    nama_lembaga_penyalur: string;
    upload_file_legal_review: string;
    upload_file_pks: string;
}

const Detail = () => {
    const { props } = usePage();

    const details = props.details as DetailProps;

    return (
        <MainPUMK
            header="Perjanjian Kerjasama"
            title="Daftar Perjanjian Kerjasama"
            secondTitle="Lihat Detail Perjanjian Kerjasama"
            titleLinks={[`${RoutePUMK.Pks}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Proposal : </label>
                        {details.status == "draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        <DownloadButton
                            url={`${EndPointRoutePumk.DownloadPks}/${details.id}`}
                        />
                        {PermissionCheck([
                            PermissionPUMK.pumkPerjanjianKerjasamaEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"PKS"}
                                addClass="ml-2"
                                url={`${EndPointRoutePumk.PksEdit}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkPerjanjianKerjasamaDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.PksDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.Pks}`}
                            />
                        )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detail Perjanjian Kerjasama</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Nama File PKS",
                                        key: "nama_file_pks",
                                    },
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nomor PKS",
                                        key: "nomor_pks",
                                    },
                                    {
                                        label: "Nama Pks",
                                        key: "nama_pks",
                                    },
                                    {
                                        label: "Tanggal PKS",
                                        key: "tanggal_pks",
                                    },
                                    {
                                        label: "Nama Pihak Kedua",
                                        key: "nama_pihak_kedua",
                                    },
                                    {
                                        label: "Nomor PKS Pihak Kedua",
                                        key: "nomor_pks_pihak_kedua",
                                    },
                                    {
                                        label: "File Legal Review",
                                        key: "upload_file_legal_review",
                                    },
                                    {
                                        label: "File PKS",
                                        key: "upload_file_pks",
                                    },
                                ]}
                                data={{
                                    nama_file_assessment:
                                        details.assessment.nama_file_assessment,
                                    nama_file_pks: details.nama_file_pks,
                                    tahun_penyaluran:
                                        details.assessment.tahun_penyaluran,
                                    nomor_pks: details.nomor_pks,
                                    nama_pks: details.nama_pks,
                                    tanggal_pks: details.tanggal_pks,
                                    nama_pihak_kedua:
                                        details.nama_lembaga_penyalur,
                                    nomor_pks_pihak_kedua:
                                        details.nomor_pks_pihak_kedua,
                                    upload_file_legal_review:
                                        details.upload_file_legal_review,
                                    upload_file_pks: details.upload_file_pks,
                                }}
                            />
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"PKS"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.PksGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
