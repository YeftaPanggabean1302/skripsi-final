import React from "react";

type SectorRow = {
    sektor: string;
    alokasi: number;
    komitmen: number;
    realisasi: number;
    sisa_anggaran_komitmen?: number; // optional, if not provided will be calculated
    sisa_anggaran_realisasi?: number; // optional, if not provided will be
    // percentages are provided by caller (no internal calculation)
    persentaseAlokasiPerSektor?: number | string;
    persentaseKomitmenPerSektor?: number | string;
    persentaseRealisasiPerSektor?: number | string;
    persentaseSisaAnggaranKomitmen?: number | string; // optional, if not provided will be calculated
    persentaseSisaAnggaranRealisasi?: number | string; // optional,
};

type RealisasiPercentMode = "total" | "komitmen";

interface Props {
    rows: SectorRow[];
    className?: string;
    // deprecated: now percentages are fully provided by caller
    realisasiPercentMode?: RealisasiPercentMode;
    // optional custom values to show in total row percentage columns
    totalsPercentages?: {
        alokasi?: number | string;
        komitmen?: number | string;
        realisasi?: number | string;
        sisa_anggaran_komitmen?: number | string;
        sisa_anggaran_realisasi?: number | string;
    };
}

const fmtCurrency = (v: number) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(v);

const fmtPercent = (v: number) =>
    `${new Intl.NumberFormat("id-ID", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(v)} %`;

const displayPercent = (v?: number | string) =>
    v === undefined || v === null
        ? "-"
        : typeof v === "string"
        ? v
        : fmtPercent(v);

const AnggaranPerSektorTable: React.FC<Props> = ({
    rows,
    className,
    totalsPercentages,
}) => {
    const totals = rows.reduce(
        (acc, r) => {
            acc.alokasi += r.alokasi || 0;
            acc.komitmen += r.komitmen || 0;
            acc.realisasi += r.realisasi || 0;
            acc.sisa_anggaran_komitmen += r.sisa_anggaran_komitmen || 0;
            acc.sisa_anggaran_realisasi += r.sisa_anggaran_realisasi || 0;
            return acc;
        },
        {
            alokasi: 0,
            komitmen: 0,
            realisasi: 0,
            sisa_anggaran_komitmen: 0,
            sisa_anggaran_realisasi: 0,
        },
    );

    return (
        <div className={className}>
            <div
                style={{
                    // clip the table so the rounded corners show
                    overflow: "hidden",
                    overflowX: "auto",
                    borderRadius: 8,
                }}
            >
                <table
                    className="table table-bordered"
                    style={{
                        width: "100%",
                        fontSize: 12,
                        borderColor: "#E3E3E6",
                        borderRadius: 8, // rounded corners
                        borderCollapse: "separate", // needed so borderRadius shows
                        borderSpacing: 0,
                    }}
                >
                    <thead style={{ background: "#FAFAFB" }}>
                        <tr style={{ textAlign: "center", color: "#3E3E3E" }}>
                            <th
                                style={{
                                    whiteSpace: "nowrap",
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                }}
                            >
                                Sektor Bantuan
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Alokasi
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Persentase Alokasi Per-Sektor
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Komitmen
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Persentase Komitmen Per-Sektor
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Realisasi
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Persentase Realisasi Per-Sektor
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Sisa Anggaran Berdasarkan Komitmen
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Persentase Sisa Anggaran Berdasarkan Komitmen
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Sisa Anggaran Berdasarkan Realisasi
                            </th>
                            <th
                                style={{
                                    verticalAlign: "middle",
                                    fontWeight: 700,
                                    textAlign: "center",
                                }}
                            >
                                Persentase Sisa Anggaran Berdasarkan Realisasi
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((r, idx) => {
                            return (
                                <tr key={idx}>
                                    <td style={{ whiteSpace: "nowrap" }}>
                                        {r.sektor}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {fmtCurrency(r.alokasi || 0)}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {displayPercent(
                                            r.persentaseAlokasiPerSektor,
                                        )}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {fmtCurrency(r.komitmen || 0)}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {displayPercent(
                                            r.persentaseKomitmenPerSektor,
                                        )}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {fmtCurrency(r.realisasi || 0)}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {displayPercent(
                                            r.persentaseRealisasiPerSektor,
                                        )}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {fmtCurrency(
                                            r.sisa_anggaran_komitmen || 0,
                                        )}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {displayPercent(
                                            r.persentaseSisaAnggaranKomitmen,
                                        )}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {fmtCurrency(
                                            r.sisa_anggaran_realisasi || 0,
                                        )}
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        {displayPercent(
                                            r.persentaseSisaAnggaranRealisasi,
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                    <tfoot>
                        <tr style={{ fontWeight: 600 }}>
                            <td>Total</td>
                            <td style={{ textAlign: "right" }}>
                                {fmtCurrency(totals.alokasi)}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {displayPercent(totalsPercentages?.alokasi)}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {fmtCurrency(totals.komitmen)}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {/* {displayPercent(totalsPercentages?.komitmen)} */}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {fmtCurrency(totals.realisasi)}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {/* {displayPercent(totalsPercentages?.realisasi)} */}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {fmtCurrency(
                                    totals.sisa_anggaran_komitmen || 0,
                                )}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {/* {displayPercent(
                                    totalsPercentages?.sisa_anggaran_komitmen,
                                )} */}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {fmtCurrency(
                                    totals.sisa_anggaran_realisasi || 0,
                                )}
                            </td>
                            <td style={{ textAlign: "right" }}>
                                {/* {displayPercent(
                                    totalsPercentages?.sisa_anggaran_realisasi,
                                )} */}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export default AnggaranPerSektorTable;
