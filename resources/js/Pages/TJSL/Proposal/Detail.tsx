import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import RejectLetterButton from "@/Components/TJSL/Components/Buttons/Proposal/RejectLetterButton";
import TakeoverButton from "@/Components/TJSL/Components/Buttons/TakeoverButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { usePage } from "@inertiajs/inertia-react";
import React from "react";

interface ProposalDetail {
    id: number;
    status: string;
    stakeholder: string;
    stakeholder_section: Record<string, any>;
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
    program_kegiatan: string;
    jumlah_bantuan_diajukan: string | number; // <-- added property
    lembaga_penerima_section?: Record<string, any>; // <-- added property
    // Add for mapping
    stakeholder_pengusul?: string | number;
    stakeholder_jenis_id?: string | number;
    dokumen_penolakan?: string; // <-- added property for rejected proposals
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

    // Use stakeholder_section from backend for dynamic rendering
    const stakeholderSectionLabels = Object.keys(
        proposal.stakeholder_section || {},
    ).map((key) => ({
        label:
            key === "stakeholder"
                ? "Jenis Stakeholder"
                : key
                      .replace(/_/g, " ")
                      .replace(/\b\w/g, (l) => l.toUpperCase()),
        key,
    }));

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
        program_kegiatan: proposal.program_kegiatan,
        jumlah_bantuan_diajukan: proposal.jumlah_bantuan_diajukan, // <-- add this
        dokumen_penolakan:
            proposal.status === "Ditolak" ? proposal.dokumen_penolakan : "",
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
                        {proposal.status === "Draft" &&
                            curUser.info.id != proposal.users_pic_id && (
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
                            proposal.status === "Draft" && (
                                <>
                                    {PermissionCheck([
                                        PermissionTJSL.tjslProposalEdit.toString(),
                                    ]) && (
                                        <EditButton
                                            label={" Proposal"}
                                            addClass="ml-2"
                                            url={`${RouteTJSL.EditProposal}/${proposal.id}`}
                                        />
                                    )}
                                    {PermissionCheck([
                                        PermissionTJSL.tjslProposalDelete.toString(),
                                    ]) && (
                                        <DeleteButton
                                            addClass="ml-2"
                                            apiUrl={`${EndPointRouteTJSL.ProposalDelete}/${proposal.id}`}
                                            redirectUrl={`${RouteTJSL.Proposal}`}
                                        />
                                    )}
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
                                labels={stakeholderSectionLabels}
                                data={proposal.stakeholder_section || {}}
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
                                        label: "Lembaga Penerima Bantuan",
                                        key: "nama_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Nama Pengusul",
                                        key: "nama_pengusul",
                                    },
                                    {
                                        label: "Email Lembaga Penyalur Bantuan",
                                        key: "email_lembaga_penyalur_bantuan",
                                    },
                                    {
                                        label: "Alamat",
                                        key: "alamat",
                                    },
                                    {
                                        label: "NPWP Lembaga Penyalur Bantuan",
                                        key: "npwp_lembaga_penyalur_bantuan",
                                    },
                                    {
                                        label: "NIB Lembaga Penyalur Bantuan",
                                        key: "nib_lembaga_penyalur_bantuan",
                                    },
                                ]}
                                data={proposal.lembaga_penerima_section || {}} // <-- use backend data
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
                                labels={
                                    proposal.status != "Ditolak"
                                        ? [
                                              {
                                                  label: "Tahun Usulan Proposal",
                                                  key: "tahun_proposal",
                                              },
                                              {
                                                  label: "Nomor Proposal",
                                                  key: "nomor_proposal",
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
                                                  label: "Jumlah Bantuan yang Diajukan",
                                                  key: "jumlah_bantuan_diajukan",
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
                                                  label: "Program Kegiatan",
                                                  key: "program_kegiatan",
                                              },
                                              {
                                                  label: "Dokument Proposal",
                                                  key: "dokumen_proposal",
                                              },
                                          ]
                                        : [
                                              {
                                                  label: "Tahun Usulan Proposal",
                                                  key: "tahun_proposal",
                                              },
                                              {
                                                  label: "Nomor Proposal",
                                                  key: "nomor_proposal",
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
                                                  label: "Jumlah Bantuan yang Diajukan",
                                                  key: "jumlah_bantuan_diajukan",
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
                                                  label: "Program Kegiatan",
                                                  key: "program_kegiatan",
                                              },
                                              {
                                                  label: "Dokument Proposal",
                                                  key: "dokumen_proposal",
                                              },
                                              {
                                                  label: "Dokument Penolakan",
                                                  key: "dokumen_penolakan",
                                              },
                                          ]
                                }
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
