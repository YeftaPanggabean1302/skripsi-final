import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import EditButtonSurvei from "@/Components/TJSL/Components/Buttons/EditButtonSurvei";
import TidakButuhSurveiButton from "@/Components/TJSL/Components/Buttons/TidakButuhSurveiButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import EditPicButton from "@/Components/TJSL/Components/Buttons/EditPicButton";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import axios from "axios";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import React, { useState } from "react";
import { usePage } from "@inertiajs/inertia-react";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";

interface DetailProps {
    details: {
        id: number;
        status: { status: string };
        tanggal_survey: string;
        lokasi_alamat: string;
        dokument: string;
        dokumen_hasil_survey: string;
        kegiatan_survey: string;
        users: { name: string };
        fsa: {
            tanggal_fsa: string;
            jumlah_bantuan_diajukan: string | number;
            tahapan: string;
            dokument: string;
            proposal: {
                tahun: string;
                no_proposal: string;
                program_kegiatan: string;
                lembaga_penerima_bantuan: { nama: string };

                tema: { tema: string };
            };
        };
    };
}

const formatTanggalFSA = (tanggal: string | null | undefined) => {
    if (!tanggal) return "-";
    const parts = tanggal.split("-");
    if (parts.length !== 3) return tanggal;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const Detail = () => {
    const { details: initialDetails, picOptions } = usePage().props as any as {
        details: DetailProps["details"];
        picOptions: any;
    };

    const [details, setDetails] = useState(initialDetails);
    const [activeTab, setActiveTab] = useState("form");
    const tabs = [
        { key: "form", label: "Form Screening Awal" },
        { key: "survei", label: "Survei" },
    ];

    let dokumentFsa: string[] = [];
    if (details.fsa && details.fsa.dokument) {
        try {
            const parsed = JSON.parse(details.fsa.dokument);
            dokumentFsa = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
            dokumentFsa = [details.fsa.dokument];
        }
    }

    let dokumentSurvei: string[] = [];
    if (details.dokument) {
        try {
            const parsed = JSON.parse(details.dokument);
            dokumentSurvei = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
            dokumentSurvei = [details.dokument];
        }
    }
    const textDokumentSurvei = dokumentSurvei.join(",");
    const textDokument = dokumentFsa.join(",");

    let dokumentHasilSurvei: string[] = [];
    if (details.dokumen_hasil_survey) {
        try {
            const parsed = JSON.parse(details.dokumen_hasil_survey);
            dokumentHasilSurvei = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
            dokumentHasilSurvei = [details.dokumen_hasil_survey];
        }
    }
    const textDokumenHasilSurvei = dokumentHasilSurvei.join(",");

    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.SurveiRefreshDetail}/${details.id}`,
            );
            if (res.data) {
                setDetails(res.data.details);
            }
        } catch (e) {
            console.error(e);
        }
    };

    const renderTabContent = (idx: number) => {
        if (tabs[idx].key === "form") {
            return (
                <VerticalTableTJSL
                    labels={[
                        {
                            label: "Tahun Usulan Proposal",
                            key: "tahun",
                        },
                        {
                            label: "Nomor Proposal",
                            key: "no_proposal",
                        },
                        {
                            label: "Nama Lembaga Penerima Bantuan",
                            key: "nama_lembaga",
                        },

                        {
                            label: "Tanggal FSA",
                            key: "tanggal_fsa",
                        },
                        {
                            label: "Sektor TJSL",
                            key: "tema",
                        },
                        {
                            label: "Program Kegiatan",
                            key: "program_kegiatan",
                        },
                        {
                            label: "Jumlah Bantuan Yang Diajukan",
                            key: "jumlah_bantuan_diajukan",
                        },
                        {
                            label: "Tahapan",
                            key: "tahapan",
                        },
                        {
                            label: "Dokumen FSA",
                            key: "dokumentFsa",
                        },
                    ]}
                    data={{
                        tahun: details.fsa?.proposal?.tahun ?? "-",
                        no_proposal: details.fsa?.proposal?.no_proposal ?? "-",
                        nama_lembaga:
                            details.fsa?.proposal?.lembaga_penerima_bantuan
                                ?.nama ?? "-",
                        tanggal_fsa: formatTanggalFSA(details.fsa?.tanggal_fsa),
                        tema: details.fsa?.proposal?.tema?.tema ?? "-",
                        program_kegiatan:
                            details.fsa?.proposal?.program_kegiatan ?? "-",
                        jumlah_bantuan_diajukan:
                            details.fsa?.jumlah_bantuan_diajukan ?? "-",
                        tahapan: details.fsa?.tahapan ?? "-",
                        dokumentFsa: dokumentFsa.length > 0 ? textDokument : "",
                    }}
                    toCurrencyColumn={["jumlah_bantuan_diajukan"]}
                />
            );
        }

        if (tabs[idx].key === "survei") {
            return (
                <VerticalTableTJSL
                    labels={[
                        {
                            label: "Tahun Usuluan Proposal",
                            key: "tahun_proposal",
                        },
                        {
                            label: "Nomor Proposal",
                            key: "no_proposal",
                        },
                        {
                            label: "Nama Lembaga Penerima Bantuan",
                            key: "nama_lembaga",
                        },
                        {
                            label: "Sektor TJSL",
                            key: "tema",
                        },
                        {
                            label: "Program Kegiatan",
                            key: "program_kegiatan",
                        },
                        {
                            label: "Nominal Bantuan",
                            key: "nominal_bantuan",
                        },
                        {
                            label: "Tanggal Survei",
                            key: "tanggal_survei",
                        },
                        {
                            label: "Lokasi Survei",
                            key: "lokasi_alamat",
                        },
                        {
                            label: "Kegiatan Survei",
                            key: "kegiatan_survei",
                        },
                        {
                            label: "Dokumen Survei",
                            key: "dokumentSurvei",
                        },
                        {
                            label: "Dokumen Hasil Survei",
                            key: "dokumen_hasil_survei",
                        },
                    ]}
                    data={{
                        tahun_proposal: details.fsa.proposal.tahun,
                        no_proposal: details.fsa.proposal.no_proposal,
                        nama_lembaga:
                            details.fsa.proposal.lembaga_penerima_bantuan.nama,
                        tema: details.fsa.proposal?.tema?.tema,
                        program_kegiatan: details.fsa.proposal.program_kegiatan,
                        nominal_bantuan: details.fsa.jumlah_bantuan_diajukan,
                        tanggal_survei: formatTanggalFSA(
                            details.tanggal_survey || "Tidak ada survei",
                        ),
                        lokasi_alamat: (() => {
                            const formatList = (arr: string[]) => {
                                return arr
                                    .filter(Boolean)
                                    .map((item, index) => (
                                        <div key={index}>{`${
                                            index + 1
                                        }. ${item}`}</div>
                                    ));
                            };

                            if (Array.isArray(details.lokasi_alamat)) {
                                return formatList(details.lokasi_alamat);
                            }

                            if (
                                typeof details.lokasi_alamat === "string" &&
                                details.lokasi_alamat.startsWith("[")
                            ) {
                                try {
                                    const arr = JSON.parse(
                                        details.lokasi_alamat,
                                    );
                                    if (Array.isArray(arr)) {
                                        return formatList(arr);
                                    }
                                } catch {}
                            }

                            return details.lokasi_alamat ? (
                                <div>1. {details.lokasi_alamat}</div>
                            ) : (
                                "Tidak ada survei"
                            );
                        })(),

                        kegiatan_survei:
                            details.kegiatan_survey || "Tidak ada survei",
                        dokumentSurvei:
                            dokumentSurvei.length > 0
                                ? textDokumentSurvei
                                : "Tidak ada survei",
                        dokumen_hasil_survei:
                            dokumentHasilSurvei.length > 0
                                ? textDokumenHasilSurvei
                                : "-",
                    }}
                    toCurrencyColumn={["nominal_bantuan"]}
                />
            );
        }

        return null;
    };

    return (
        <MainTJSL
            header="Survei"
            title="Daftar Survei"
            secondTitle="Lihat Detil Survei"
            titleLinks={[`${RouteTJSL.Survei}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Survei : </label>
                        {details.status?.status === "Baru" ? (
                            <button
                                type="button"
                                className=" badge-primary-tjsl-survei ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Baru
                            </button>
                        ) : details.status?.status === "Tidak Survei" ? (
                            <button
                                type="button"
                                className=" badge-secondary-tjsl-survei ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Tidak Survei
                            </button>
                        ) : (
                            <button
                                type="button"
                                className=" badge-success-tjsl-survei ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Survei
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {/* if user have permission Edit PIC PT SMI */}
                        {PermissionCheck([
                            PermissionTJSL.tjslSurveyChangePic,
                        ]) ? (
                            <>
                                <EditPicButton
                                    url={`${EndPointRouteTJSL.SurveiEditPic}/${details.id}`}
                                    picOptions={picOptions}
                                    onSuccess={refreshDetails}
                                    currentPic={details.users?.name}
                                />
                                <DownloadButton
                                    addClass="ml-2"
                                    url={`${EndPointRouteTJSL.SurveiDownload}/${details.id}`}
                                />
                            </>
                        ) : (
                            <>
                                {/* Edit PIC biasa */}
                                {PermissionCheck([
                                    PermissionTJSL.tjslSurveyChangePic,
                                ]) && (
                                    <EditPicButton
                                        url={`${EndPointRouteTJSL.SurveiEditPic}/${details.id}`}
                                        picOptions={picOptions}
                                        onSuccess={refreshDetails}
                                        currentPic={details.users.name}
                                    />
                                )}

                                {/* Download tetap tampil untuk semua */}
                                <DownloadButton
                                    addClass="ml-2"
                                    url={`${EndPointRouteTJSL.SurveiDownload}/${details.id}`}
                                />

                                {/* Hanya role biasa (bukan PT SMI) yang bisa edit survei */}
                                {PermissionCheck([
                                    PermissionTJSL.tjslSurveyEdit,
                                ]) && (
                                    <>
                                        {details.status?.status ===
                                            "Survei" && (
                                            <EditButton
                                                label=" Survei"
                                                addClass="ml-2"
                                                url={`${RouteTJSL.EditSurvei}/${details.id}`}
                                            />
                                        )}

                                        {details.status?.status ===
                                            "Tidak Survei" && (
                                            <EditButtonSurvei
                                                label="Butuh survei"
                                                addClass="ml-2"
                                                url={`${RouteTJSL.EditSurvei}/${details.id}`}
                                            />
                                        )}

                                        {details.status?.status !== "Survei" &&
                                            details.status?.status !==
                                                "Tidak Survei" && (
                                                <>
                                                    <EditButtonSurvei
                                                        label="Butuh survei"
                                                        addClass="ml-2"
                                                        url={`${RouteTJSL.EditSurvei}/${details.id}`}
                                                    />
                                                    <TidakButuhSurveiButton
                                                        addClass="ml-2"
                                                        apiUrl={`${RouteTJSL.SurveiSetTidakSurvei}/${details.id}`}
                                                        onSuccess={
                                                            refreshDetails
                                                        }
                                                    />
                                                </>
                                            )}
                                    </>
                                )}
                            </>
                        )}
                    </div>

                    <div className="col-12 mt-3">
                        <CardNoHeader addClassCard="pb-0">
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-tjsl)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b style={{ color: "var(--blue-navtabs)" }}>
                                        Detil Survei
                                    </b>
                                </label>
                            </div>
                            <div className="card card-border shadow mt-3">
                                <div className="custom-tabs-tjsl">
                                    <ul
                                        className="nav nav-tabs"
                                        style={{ overflow: "unset" }}
                                        role="tablist"
                                    >
                                        {tabs.map((tab) => (
                                            <li
                                                className="nav-item"
                                                key={tab.key}
                                            >
                                                <a
                                                    className={`nav-link ${
                                                        activeTab === tab.key
                                                            ? "active show font-weight-bold"
                                                            : "not-active"
                                                    }`}
                                                    id={`${tab.key}-tab`}
                                                    type="button"
                                                    role="tab"
                                                    aria-controls={tab.key}
                                                    aria-selected={
                                                        activeTab === tab.key
                                                    }
                                                    onClick={() =>
                                                        setActiveTab(tab.key)
                                                    }
                                                >
                                                    {tab.label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                    <div
                                        className="tab-content"
                                        style={{ height: "550px" }}
                                    >
                                        {tabs.map((tab, idx) => (
                                            <div
                                                key={tab.key}
                                                className={`tab-pane fade ${
                                                    activeTab === tab.key
                                                        ? "active show"
                                                        : ""
                                                }`}
                                                id={tab.key}
                                                role="tabpanel"
                                                aria-labelledby={`${tab.key}-tab`}
                                            >
                                                {activeTab === tab.key &&
                                                    renderTabContent(idx)}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Survei"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.SurveiHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
