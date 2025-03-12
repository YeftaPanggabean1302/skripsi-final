import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import PdfPreview from "@/Components/PUMK/Components/IFrame/PdfPreview";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        nama_file_assessment: string;
        nama_file_memo: string;
        tahun_penyaluran: string;
        nomor_memo: string;
        perihal: string;
        tanggal_memo: string;
        upload_file: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    const firstFileName = details.upload_file.split(",")[0].trim();
    const pdfSource = `storage/uploads/memo_penyaluran_pumk/${firstFileName}`;

    return (
        <MainPUMK
            header="Memo Penyaluran"
            title="Daftar Memo Penyaluran"
            secondTitle="Lihat Detil Memo Penyaluran"
            titleLinks={[`${RoutePUMK.MemoPenyaluran}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0 ">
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
                            url={`${EndPointRoutePumk.DownloadMemoProposal}/${details.id}`}
                        />
                        {PermissionCheck([
                            PermissionPUMK.pumkMemoPenyalurEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"Memo Penyalur"}
                                addClass="ml-2"
                                url={`${EndPointRoutePumk.MemoProposalEdit}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkMemoPenyalurDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.MemoProposalDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.MemoPenyaluran}`}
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
                                    <b>Detil Memo Proposal</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Nama File Memo",
                                        key: "nama_file_memo",
                                    },
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nomor Memo",
                                        key: "nomor_memo",
                                    },
                                    {
                                        label: "Perihal",
                                        key: "perihal",
                                    },
                                    {
                                        label: "Tanggal Memo",
                                        key: "tanggal_memo",
                                    },
                                    {
                                        label: "File Memo",
                                        key: "upload_file",
                                    },
                                ]}
                                data={{
                                    nama_file_assessment:
                                        details.nama_file_assessment,
                                    nama_file_memo: details.nama_file_memo,
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nomor_memo: details.nomor_memo,
                                    perihal: details.perihal,
                                    tanggal_memo: details.tanggal_memo,
                                    upload_file: details.upload_file,
                                }}
                                toCurrencyColumn={[
                                    "jumlah_anggaran_pumk",
                                    "total_bayar_ke_SMI",
                                ]}
                            />
                            {details.upload_file &&
                                details.upload_file.trim() !== "" && (
                                    <PdfPreview
                                        addClass="mt-5"
                                        sourceFile={pdfSource}
                                    />
                                )}
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Memo Penyalur"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.MemoProposalGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
