import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import RejectLetterButton from "@/Components/TJSL/Components/Buttons/Proposal/RejectLetterButton";
import TakeoverButton from "@/Components/TJSL/Components/Buttons/TakeoverButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React from "react";

interface ProposalDetail {
    id: number;
    status: string;
    stakeholder: string;
    stakeholder_nama_yayasan: string;
    stakeholder_nama_pic: string;
    stakeholder_nomor_kontak: string;
    nomor_proposal: string;
    tahun_proposal: string;
    judul_proposal: string;
    tema_proposal: string;
    deskripsi_proposal: string;
    wilayah: string;
    jumlah_penerima_bantuan: string;
    email_pic: string;
    nama_pic_pt_smi: string;
    dokument: string;
    tanggal_proposal: string;
    nama_lembaga_penerima_bantuan: string;
    email_lembaga_penerima_bantuan: string;
    users_pic_id: number;
}

interface CurrentUser {
    info: {
        id: number;
        name: string;
    };
}

interface DetailProps {
    proposal: ProposalDetail;
}

const Detail = ({ proposal }: DetailProps) => {
    const { props } = usePage();

    const curUser = props.user as CurrentUser;

    // Map backend keys to frontend table keys
    const stakeholderData = {
        stakeholder_pengusul: proposal.stakeholder,
        nama_lembaga_penyalur: proposal.stakeholder_nama_yayasan,
        nama_pic: proposal.stakeholder_nama_pic,
        nomor_kontak_pic: proposal.stakeholder_nomor_kontak,
    };

    const proposalData = {
        tahun_proposal: proposal.tahun_proposal,
        nomor_proposal: proposal.nomor_proposal,
        nama_lembaga_penerima_bantuan: proposal.nama_lembaga_penerima_bantuan,
        email_lembaga_penerima_bantuan: proposal.email_lembaga_penerima_bantuan,
        judul_proposal: proposal.judul_proposal,
        tema_proposal: proposal.tema_proposal,
        tanggal_proposal: proposal.tanggal_proposal,
        deskripsi_singkat_proposal: proposal.deskripsi_proposal,
        wilayah: proposal.wilayah,
        jumlah_penerima_bantuan: proposal.jumlah_penerima_bantuan,
        email_pic: proposal.email_pic,
        nama_pic_pt_smi: proposal.nama_pic_pt_smi,
        dokumen_proposal: proposal.dokument,
    };

    return (
        <MainTJSL
            header="Proposal"
            title="Daftar Proposal"
            secondTitle="Lihat Detail Proposal"
            titleLinks={[`${RouteTJSL.Proposal}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Proposal : </label>
                        {proposal.status === "Draft" && (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                {proposal.status}
                            </button>
                        )}

                        {proposal.status === "Diproses" && (
                            <button
                                type="button"
                                className="badge badge-secondary-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                {proposal.status}
                            </button>
                        )}

                        {proposal.status === "Baru" && (
                            <button
                                type="button"
                                className="badge badge-info-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                {proposal.status}
                            </button>
                        )}

                        {proposal.status === "Ditolak" && (
                            <button
                                type="button"
                                className="badge badge-danger-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                {proposal.status}
                            </button>
                        )}

                        {proposal.status === "Disetujui" && (
                            <button
                                type="button"
                                className="badge badge-success-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                {proposal.status}
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {proposal.status === "Diproses" && (
                            <TakeoverButton
                                apiUrl={`${EndPointRouteTJSL.ProposalTakeOver}/${proposal.id}`}
                                redirectUrl={`${RouteTJSL.Proposal}`}
                                addClass="mr-2"
                            />
                        )}

                        {proposal.status === "Ditolak" && (
                            <RejectLetterButton
                                addClass="mr-2"
                                url={`${EndPointRouteTJSL.ProposalRejectLetter}/${proposal.id}`}
                            />
                        )}

                        <DownloadButton
                            url={`${EndPointRouteTJSL.ProposalDownload}/${proposal.id}`}
                        />

                        {curUser.info.id == proposal.users_pic_id &&
                            (proposal.status === "Draft" ||
                                proposal.status === "Diproses") && (
                                <>
                                    <EditButton
                                        label={" Proposal"}
                                        addClass="ml-2"
                                        url={`${RouteTJSL.EditProposal}/${proposal.id}`}
                                    />
                                    <DeleteButton
                                        addClass="ml-2"
                                        apiUrl={`${EndPointRouteTJSL.ProposalDelete}/${proposal.id}`}
                                        redirectUrl={`${RouteTJSL.Proposal}`}
                                    />
                                </>
                            )}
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
                                        label: "Nama Yayasan / Lembaga / Kelompok Penyalur",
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
                                data={stakeholderData}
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
                                    height="1"
                                    viewBox="0 0 100 1"
                                    preserveAspectRatio="none"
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
                                        key: "tahun_proposal",
                                    },
                                    {
                                        label: "Nomor Proposal",
                                        key: "nomor_proposal",
                                    },
                                    {
                                        label: "Nama Lembaga Penerima Bantuan",
                                        key: "nama_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Email Lembaga Penerima Bantuan",
                                        key: "email_lembaga_penerima_bantuan",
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
                                data={proposalData}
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
                        apiEndpoint={`${EndPointRouteTJSL.ProposalHistoryLog}/${proposal.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
