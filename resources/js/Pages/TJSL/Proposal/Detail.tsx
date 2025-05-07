import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import TakeoverButton from "@/Components/TJSL/Components/Buttons/TakeoverButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        estimasi_biaya: number;
        nama_file_assessment: string;
        nama_file_fpkk: string;
        tanggal_assessment: string;
        tahun_penyaluran: string;
        nomor_fpkk: string;
        nama_kegiatan: string;
        tanggal_fpkk: string;
        waktu_pelaksanaan: string;
        nama_lembaga_penyalur: string;
        upload_file: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainTJSL
            header="Proposal"
            title="Detail Proposal"
            secondTitle="Lihat Detil Proposal"
            titleLinks={[`${RouteTJSL.DetailProposal}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Proposal : </label>
                        <button
                            type="button"
                            className="badge badge-warning-tjsl ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Draft
                        </button>
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        <TakeoverButton
                            apiUrl=""
                            redirectUrl=""
                            addClass="mr-2"
                        />
                        <DownloadButton
                            url={`${EndPointRouteTJSL.ProposalDownload}/${1}`}
                        />
                        <EditButton
                            label={" Proposal"}
                            addClass="ml-2"
                            url={`${RouteTJSL.EditProposal}/${1}`}
                        />
                        <DeleteButton
                            addClass="ml-2"
                            apiUrl={`${EndPointRouteTJSL.ProposalDelete}/${1}`}
                            redirectUrl={`${RouteTJSL.Proposal}`}
                        />
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader addClass="mt-3">
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-tjsl)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detil Proposal</b>
                                </label>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Stake Holder Pengusul",
                                        key: "stakeholder_pengusul",
                                    },
                                    {
                                        label: "Nama Yayasan / Lembaga / Kelompok Penyalur *",
                                        key: "nama_lembaga_penyalur",
                                    },
                                    {
                                        label: "Nama PIC",
                                        key: "nama_pic",
                                    },
                                    {
                                        label: "Nomor Kontak PIC",
                                        key: "nomor_kontak_pic",
                                    },
                                ]}
                                data={{}}
                                addStyle={{
                                    marginBottom: "0px",
                                }}
                                toCurrencyColumn={[]}
                                dateFormatColumn={[]}
                            />
                            <div
                                className="col-12 px-0 text-center"
                                style={{ overflow: "hidden" }}
                            >
                                <svg
                                    width="100%"
                                    height="1" // Adjust height if needed
                                    viewBox="0 0 100 1" // Enhanced viewBox
                                    preserveAspectRatio="none" // Ensures the line stretches to fit the container
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="100"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        stroke-dasharray="1 1"
                                    />
                                </svg>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Tahun Usulan Proposal",
                                        key: "stakeholder_pengusul",
                                    },
                                    {
                                        label: "Nomor Proposal",
                                        key: "nama_lembaga_penyalur",
                                    },
                                    {
                                        label: "Nama Lembaga Penyalur Bantuan",
                                        key: "nama_pic",
                                    },
                                    {
                                        label: "Email Lembaga Penyalur Bantuan",
                                        key: "nomor_kontak_pic",
                                    },
                                    {
                                        label: "Nama Lembaga Penerima Bantuan",
                                        key: "nama_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Judul Proposal",
                                        key: "judul_proposal",
                                    },
                                    {
                                        label: "Tema Proposal",
                                        key: "tema_proposal",
                                    },
                                    {
                                        label: "Tanggal Proposal",
                                        key: "tanggal_proposal",
                                    },
                                    {
                                        label: "Deskripsi Singkat Proposal",
                                        key: "deskripsi_singkat_proposal",
                                    },
                                    {
                                        label: "Wilayah",
                                        key: "wilayah",
                                    },
                                    {
                                        label: "Jumlah Penerima Bantuan",
                                        key: "jumlah_penerima_bantuan",
                                    },
                                    {
                                        label: "Email PIC PT.SMI",
                                        key: "email_pic",
                                    },
                                    {
                                        label: "Nama PIC PT.SMI",
                                        key: "nama_pic_pt_smi",
                                    },
                                    {
                                        label: "Dokument Proposal",
                                        key: "dokumen_proposal",
                                    },
                                ]}
                                data={{}}
                                toCurrencyColumn={[]}
                                dateFormatColumn={[]}
                            />
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Proposal"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.ProposalDetail}/${1}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
