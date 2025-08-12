import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React from "react";
import { usePage } from "@inertiajs/inertia-react";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import AnggaranPerSektorTable from "@/Components/TJSL/Components/Table/Anggaran/AnggaranPerSektorTable";

const Detail = () => {
    const { details, anggaranDetails, canDelete } = usePage().props as any;

    const id = details?.id;
    const parsedDetails = Array.isArray(anggaranDetails) ? anggaranDetails : [];

    const totalAlokasi = React.useMemo(
        () =>
            parsedDetails.reduce(
                (sum: number, d: any) => sum + Number(d?.alokasi ?? 0),
                0,
            ),
        [parsedDetails],
    );

    const totalKomitmen = React.useMemo(
        () =>
            parsedDetails.reduce(
                (sum: number, d: any) => sum + Number(d?.komitmen ?? 0),
                0,
            ),
        [parsedDetails],
    );

    const totalRealisasi = React.useMemo(
        () =>
            parsedDetails.reduce(
                (sum: number, d: any) => sum + Number(d?.realisasi ?? 0),
                0,
            ),
        [parsedDetails],
    );

    const pct = React.useCallback(
        (val: number, denom: number) =>
            denom > 0 ? Number(((val / denom) * 100).toFixed(1)) : 0,
        [],
    );

    const rows = React.useMemo(
        () =>
            parsedDetails.map((d: any) => {
                const alokasi = Number(d?.alokasi ?? 0);
                const komitmen = Number(d?.komitmen ?? 0);
                const realisasi = Number(d?.realisasi ?? 0);
                return {
                    sektor: d?.tema?.tema ?? "-",
                    alokasi,
                    komitmen,
                    realisasi,
                    persentaseAlokasiPerSektor: pct(alokasi, totalAlokasi),
                    persentaseKomitmenPerSektor: pct(komitmen, totalKomitmen),
                    persentaseRealisasiPerSektor: pct(
                        realisasi,
                        totalRealisasi,
                    ),
                    persentaseSisaDariAlokasi:
                        alokasi > 0 ? pct(alokasi - realisasi, alokasi) : 0,
                };
            }),
        [parsedDetails, totalAlokasi, totalKomitmen, totalRealisasi, pct],
    );

    const totalsPercentages = React.useMemo(
        () => ({
            alokasi: totalAlokasi > 0 ? 100 : 0,
            komitmen: totalKomitmen > 0 ? 100 : 0,
            realisasi: totalRealisasi > 0 ? 100 : 0,
            sisaDariAlokasi: pct(totalAlokasi - totalRealisasi, totalAlokasi),
        }),
        [totalAlokasi, totalKomitmen, totalRealisasi, pct],
    );

    return (
        <MainTJSL
            header="Anggaran Bantuan TJSL"
            title="Daftar Anggaran Bantuan TJSL Per Tahun"
            secondTitle="Lihat Detil Anggaran Bantuan TJSL"
            titleLinks={[`${RouteTJSL.Anggaran}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Anggaran : </label>
                        {details?.status?.status === "Draft" ? (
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
                        {PermissionCheck([
                            PermissionTJSL.tjslAnggaranEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"Anggaran"}
                                url={`${RouteTJSL.EditAnggaran}/${id}`}
                                addClass="mr-2"
                            />
                        )}
                        {PermissionCheck([
                            PermissionTJSL.tjslAnggaranDelete.toString(),
                        ]) &&
                            canDelete && (
                                <DeleteButton
                                    apiUrl={`${RouteTJSL.DeleteAnggaran}/${id}`}
                                    addClass="mr-2"
                                    redirectUrl={`${RouteTJSL.Anggaran}`}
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
                                        Detil Anggaran TJSL
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun",
                                    },
                                ]}
                                data={{
                                    tahun: details?.tahun ?? "-",
                                }}
                            />
                            <div
                                className="col-12 px-1 mb-1 text-center"
                                style={{
                                    overflow: "hidden",
                                    paddingLeft: "1.1em",
                                }}
                            >
                                <svg
                                    width="100%"
                                    height="1"
                                    viewBox="0.5 0 90 1.6"
                                    preserveAspectRatio="none"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="100"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        strokeDasharray="1 1"
                                    />
                                </svg>
                            </div>
                            <div className="col-12 px-0">
                                <AnggaranPerSektorTable
                                    rows={rows}
                                    totalsPercentages={totalsPercentages}
                                />
                            </div>
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Anggaran"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.AnggaranHistoryLog}/${id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
