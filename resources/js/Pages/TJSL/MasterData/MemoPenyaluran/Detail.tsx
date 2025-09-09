import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { useState } from "react";
import axios from "axios";
import React, { useEffect } from "react";
import { usePage } from "@inertiajs/inertia-react";
import TableMemoPenyaluran from "@/Components/TJSL/Components/Table/TableMemoPenyaluran";
import { TableFilterSektor } from "@/Modules/TJSL/Data/Table";
import { Table } from "antd";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

interface DetailProps {
    details: {
        id: number;
        penyaluran_ke: string;
        nomor_penyaluran: string;
        perihal: string;
        tanggal: string;
        dokument: string;
        status: string;
        tahun: string;
        nomor_memo: string;
        anggaran_program_tjsl: string | number;
    };
}
const formatTanggalMemo = (tanggal: string | null | undefined) => {
    if (!tanggal) return "-";
    const parts = tanggal.split("-");
    if (parts.length !== 3) return tanggal;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const Detail = () => {
    const { details: initialDetails, jumlahAnggaranPerTermin } = usePage()
        .props as any as {
        details: DetailProps["details"];
        picOptions: any;
        jumlahAnggaranPerTermin: {
            penyaluran_ke: string;
            jumlah_anggaran_total: number;
        }[];
    };
    let dokument: string[] = [];

    const [details, setDetails] = React.useState(initialDetails);

    const jumlahAnggaran =
        jumlahAnggaranPerTermin?.find(
            (item) => item.penyaluran_ke == details.penyaluran_ke,
        )?.jumlah_anggaran_total || 0;

    if (details.dokument) {
        try {
            const parsed = JSON.parse(details.dokument);
            dokument = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
            dokument = [details.dokument];
        }
    }
    const textDokument = dokument.join(",");
    const firstFileName = dokument[0];
    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.MemoPenyaluranRefreshDetail}/${details.id}`,
            );

            // Inertia returns a full page, so extract the props
            if (res.data) {
                setDetails(res.data.details);
            }
        } catch (e) {
            // Optionally handle error
        }
    };

    const [tableApiEndpoint, setTableApiEndpoint] = useState<string>("");
    const [sektorOption, setSektorOption] = React.useState<
        { value: string; label: string }[]
    >([]);

    React.useEffect(() => {
        if (details && details.penyaluran_ke) {
            setTableApiEndpoint(
                `${RouteTJSL.DetailMemoPenyaluranSektor}?penyaluran_ke=${details.penyaluran_ke}&tahun=${details.tahun}`,
            );
            axios
                .get(
                    `${EndPointRouteTJSL.MemoPenyaluranGetSektorName}?penyaluran_ke=${details.penyaluran_ke}&tahun=${details.tahun}`,
                )
                .then((res) => {
                    const sektorOptions = (res.data || []).map((item: any) => ({
                        value: item.tema,
                        label: item.tema,
                    }));
                    setSektorOption(sektorOptions);
                })
                .catch(() => setSektorOption([]));
        } else {
            setTableApiEndpoint("");
            setSektorOption([]);
        }
    }, [details]);
    return (
        <MainTJSL
            header="Memo Penyaluran"
            title="Daftar Memo Penyaluran"
            secondTitle="Lihat Detil Memo Penyaluran"
            titleLinks={[`${RouteTJSL.MemoPenyaluran}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Memo Penyaluran : </label>
                        {details.status === "Draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {dokument.length > 0 && firstFileName && (
                            <DownloadButton
                                addClass="ml-2"
                                url={`${EndPointRouteTJSL.MemoPenyaluranDownload}/${details.id}`}
                            />
                        )}
                        {PermissionCheck([
                            PermissionTJSL.tjslMemoPenyaluranEdit,
                        ]) && (
                            <EditButton
                                label="Memo Penyaluran"
                                addClass="ml-2"
                                url={`${RouteTJSL.EditMemoPenyaluran}/${details.id}`}
                            />
                        )}
                        {PermissionCheck([
                            PermissionTJSL.tjslMemoPenyaluranDelete,
                        ]) &&
                            details.status !== "Selesai" && (
                                <DeleteButton
                                    addClass="ml-2"
                                    apiUrl={`${RouteTJSL.DeleteMemoPenyaluran}/${details.id}`}
                                    redirectUrl={`${RouteTJSL.MemoPenyaluran}`}
                                />
                            )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-tjsl)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b style={{ color: "var(--blue-navtabs)" }}>
                                        Detil Memo Penyaluran
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun",
                                    },
                                    {
                                        label: "Nomor Memo Payung",
                                        key: "nomor_memo_payung",
                                    },
                                    {
                                        label: "Memo Penyaluran Ke-",
                                        key: "penyaluran_ke",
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
                                        key: "tanggal",
                                    },
                                    {
                                        label: "Jumlah Anggaran Total",
                                        key: "jumlah_anggaran_total",
                                    },
                                    {
                                        label: "File Memo",
                                        key: "dokument",
                                    },
                                ]}
                                data={{
                                    tahun: details.tahun,
                                    nomor_memo_payung: details.nomor_memo,
                                    penyaluran_ke: details.penyaluran_ke,
                                    nomor_memo: details.nomor_penyaluran,
                                    perihal: details.perihal,
                                    tanggal: formatTanggalMemo(details.tanggal),
                                    jumlah_anggaran_total: jumlahAnggaran,
                                    dokument:
                                        dokument.length > 0 ? textDokument : "",
                                }}
                                toCurrencyColumn={["jumlah_anggaran_total"]}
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
                            <div className="row justify-content-center mt-3">
                                <div className="col-12">
                                    {tableApiEndpoint && (
                                        <TableMemoPenyaluran
                                            apiEndpoint={tableApiEndpoint}
                                            linkDetail={""}
                                            toCurrencyColumn={[
                                                "anggaran_yang_disetujui",
                                            ]}
                                            columns={TableFilterSektor}
                                            sektorOption={sektorOption}
                                        />
                                    )}
                                </div>
                            </div>
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Memo Penyaluran"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.MemoPenyaluranHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
