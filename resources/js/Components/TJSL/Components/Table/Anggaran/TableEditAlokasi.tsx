import React, { useEffect, useMemo, useState } from "react";

interface Detail {
    label: string;
    alokasi: number;
    sisa: number;
}

interface TableEditAlokasiProps {
    sektorList: string[]; // all sektor to display
    details: Detail[]; // existing data (alokasi & sisa)
    value?: Record<string, number>; // current edited alokasi map
    onChange?: (data: Record<string, number>) => void;
    invalidSectors?: string[];
    errorMessage?: string | null;
    onPoolChange?: (pool: number) => void; // new
}

export const TableEditAlokasi: React.FC<TableEditAlokasiProps> = ({
    sektorList,
    details,
    value = {},
    onChange,
    invalidSectors = [],
    errorMessage,
    onPoolChange, // new
}) => {
    const UNALLOC_LABEL = "Anggaran Yang Belum Di Alokasikan";

    // baseline: original alokasi & spent per sektor
    const baseline = useMemo(
        () =>
            details.reduce<Record<string, { alokasi: number; spent: number }>>(
                (acc, d) => {
                    const spent = d.alokasi - d.sisa;
                    acc[d.label] = {
                        alokasi: d.alokasi,
                        spent: spent < 0 ? 0 : spent,
                    };
                    return acc;
                },
                {},
            ),
        [details],
    );
    // NEW: total original alokasi
    const baselineTotal = useMemo(
        () =>
            Object.values(baseline).reduce(
                (sum, b) => sum + (b.alokasi || 0),
                0,
            ),
        [baseline],
    );

    // editable alokasi per sektor (numbers)
    const [alokasi, setAlokasi] = useState<Record<string, number>>({});
    // pool of freed budget
    const [unallocated, setUnallocated] = useState<number>(0);
    // NEW: draft raw input per sektor
    const [draft, setDraft] = useState<Record<string, string>>({});

    // initialize from incoming value/baseline (guarded to prevent loops)
    useEffect(() => {
        const needInit = Object.keys(alokasi).length === 0;
        const missingSectors = sektorList.filter(
            (s) => alokasi[s] === undefined,
        );

        if (!needInit && missingSectors.length === 0) return;

        const next: Record<string, number> = { ...alokasi };
        sektorList.forEach((s) => {
            if (next[s] === undefined) {
                const fromValue =
                    typeof value[s] === "number"
                        ? value[s]
                        : baseline[s]?.alokasi || 0;
                next[s] = fromValue;
            }
        });

        setAlokasi(next);

        if (needInit) {
            // recompute initial pool based on provided/ baseline values
            const total = sektorList.reduce(
                (sum, s) => sum + (next[s] ?? 0),
                0,
            );
            const initialPool = baselineTotal - total;
            if (unallocated !== initialPool) {
                setUnallocated(initialPool);
                onPoolChange && onPoolChange(initialPool);
            }
        }

        // only notify parent if we actually changed something
        if (onChange && (needInit || missingSectors.length)) {
            onChange(next);
        }
    }, [sektorList, baseline, baselineTotal]); // added baselineTotal

    // helper
    const formatNumber = (val: string | number) =>
        new Intl.NumberFormat("id-ID").format(Number(val) || 0);

    // NEW: recompute pool helper
    const recomputePool = (updated: Record<string, number>) => {
        const currentTotal = sektorList.reduce(
            (sum, s) => sum + (updated[s] ?? 0),
            0,
        );
        const pool = baselineTotal - currentTotal;
        if (pool !== unallocated) {
            setUnallocated(pool);
            onPoolChange && onPoolChange(pool);
        }
    };

    // NEW: begin edit (populate draft with unformatted number)
    const beginEdit = (sektor: string) => {
        setDraft((prev) => {
            if (prev[sektor] !== undefined) return prev;
            const current = alokasi[sektor] ?? baseline[sektor]?.alokasi ?? 0;
            return { ...prev, [sektor]: String(current) };
        });
    };

    // NEW: handle typing (free)
    const handleDraftChange = (sektor: string, raw: string) => {
        const digits = raw.replace(/[^\d]/g, "");
        setDraft((prev) => ({ ...prev, [sektor]: digits }));
    };

    // NEW: helper to get draft (raw) numeric value for a sektor
    const getRawDraftValue = (sektor: string): number => {
        if (draft[sektor] !== undefined) return Number(draft[sektor] || 0);
        return alokasi[sektor] ?? 0;
    };

    // NEW: dynamic max for a sektor given current (possibly draft) context
    const getDynamicMax = (target: string): number => {
        // total remaining budget after allocating others (cannot exceed baselineTotal)
        const othersSum = sektorList.reduce((sum, s) => {
            if (s === target) return sum;
            const spentO = baseline[s]?.spent ?? 0;
            // committed or draft value
            let valO = getRawDraftValue(s);
            if (valO < spentO) valO = spentO;
            return sum + valO;
        }, 0);
        const remaining = baselineTotal - othersSum;
        // floor at spent to guarantee min feasibility
        const spent = baseline[target]?.spent ?? 0;
        return remaining < spent ? spent : remaining;
    };

    // UPDATED: commit uses dynamic max instead of baseline static max
    const commitDraft = (sektor: string) => {
        if (draft[sektor] === undefined) return;
        let num = Number(draft[sektor] || 0);
        const spent = baseline[sektor]?.spent ?? 0;
        const dynMax = getDynamicMax(sektor);
        if (num < spent) num = spent;
        else if (num > dynMax) num = dynMax;
        setAlokasi((prev) => {
            const updated = { ...prev, [sektor]: num };
            recomputePool(updated);
            onChange && onChange(updated);
            return updated;
        });
        setDraft((prev) => {
            const next = { ...prev };
            delete next[sektor];
            return next;
        });
    };

    // UPDATED: computeSisa uses dynamic max when sector is in draft
    const computeSisa = (sektor: string) => {
        const spent = baseline[sektor]?.spent ?? 0;
        let current = getRawDraftValue(sektor);
        const dynMax = getDynamicMax(sektor);
        if (current < spent) current = spent;
        if (current > dynMax) current = dynMax;
        return current - spent;
    };

    // UPDATED: preview total alokasi (draft aware + dynamic max)
    const previewTotalAlokasi = useMemo(() => {
        return sektorList.reduce((sum, sektor) => {
            const spent = baseline[sektor]?.spent ?? 0;
            let val = getRawDraftValue(sektor);
            const dynMax = getDynamicMax(sektor);
            if (val < spent) val = spent;
            if (val > dynMax) val = dynMax;
            return sum + val;
        }, 0);
    }, [sektorList, draft, alokasi, baseline]);

    // UPDATED: per-sektor exceed flag for styling
    const isExceeding = (sektor: string) => {
        if (draft[sektor] === undefined) return false;
        return getRawDraftValue(sektor) > getDynamicMax(sektor);
    };

    const previewUnallocated = useMemo(
        () => baselineTotal - previewTotalAlokasi,
        [baselineTotal, previewTotalAlokasi],
    );

    const previewTotalSisa = useMemo(
        () =>
            sektorList.reduce((sum, sektor) => sum + computeSisa(sektor), 0) +
            previewUnallocated,
        [sektorList, draft, alokasi, previewUnallocated],
    );

    const totalAlokasi = sektorList.reduce(
        (sum, sektor) => sum + (alokasi[sektor] ?? 0),
        0,
    );
    const totalSisa =
        sektorList.reduce((sum, sektor) => sum + computeSisa(sektor), 0) +
        unallocated;

    return (
        <div
            className="table-container mb-0"
            style={{ overflow: "hidden", borderRadius: "12px" }}
        >
            <table
                className="table mb-0"
                style={{
                    borderCollapse: "separate",
                    borderSpacing: 0,
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #dee2e6",
                }}
            >
                <thead>
                    <tr style={{ background: "#F9FBFE" }}>
                        <th
                            className="text-center align-middle"
                            style={{ width: "45%" }}
                        >
                            <b>Sektor Bantuan</b>
                        </th>
                        <th
                            className="text-center align-middle"
                            style={{ width: "30%" }}
                        >
                            <b>Alokasi</b>
                        </th>
                        <th
                            className="text-center align-middle"
                            style={{ width: "25%" }}
                        >
                            <b>Sisa Nominal Yang Belum Dipakai</b>
                        </th>
                    </tr>
                </thead>
                <tbody className="fs-9">
                    {sektorList.map((sektor) => {
                        const isInvalid = invalidSectors.includes(sektor);
                        const rowBorder = isInvalid
                            ? { border: "1px solid #E7242A" }
                            : {};
                        return (
                            <tr key={sektor}>
                                <td className="align-middle" style={rowBorder}>
                                    {sektor}
                                </td>
                                <td
                                    className="align-middle"
                                    style={{ minWidth: 180, ...rowBorder }}
                                >
                                    <div className="input-group">
                                        <span className="input-group-text fs-9 border-0 bg-transparent">
                                            Rp
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control fs-9 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                            value={
                                                draft[sektor] !== undefined
                                                    ? draft[sektor]
                                                    : typeof alokasi[sektor] ===
                                                      "number"
                                                    ? formatNumber(
                                                          alokasi[sektor],
                                                      )
                                                    : ""
                                            }
                                            onFocus={() => beginEdit(sektor)}
                                            onChange={(e) =>
                                                handleDraftChange(
                                                    sektor,
                                                    e.target.value,
                                                )
                                            }
                                            onBlur={() => commitDraft(sektor)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.currentTarget.blur();
                                                } else if (e.key === "Escape") {
                                                    setDraft((prev) => {
                                                        const next = {
                                                            ...prev,
                                                        };
                                                        delete next[sektor];
                                                        return next;
                                                    });
                                                }
                                            }}
                                            placeholder="Masukan nominal"
                                            style={{
                                                fontSize: ".9rem",
                                                background: "transparent",
                                                border: "none",
                                                outline: "none",
                                                boxShadow: "none",
                                                // highlight when exceeding dynamic max
                                                borderBottom:
                                                    draft[sektor] !==
                                                        undefined &&
                                                    isExceeding(sektor)
                                                        ? "1px solid #E7242A"
                                                        : "none",
                                            }}
                                        />
                                    </div>
                                </td>
                                <td
                                    className="align-middle"
                                    style={{
                                        background: "#E2E2E5",
                                        ...rowBorder,
                                    }}
                                >
                                    <div
                                        className="d-flex justify-content-between"
                                        style={{ fontSize: ".85rem" }}
                                    >
                                        <span>Rp</span>
                                        <span className="text-right">
                                            {formatNumber(computeSisa(sektor))}
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                    {/* Anggaran Tak Bertuan row */}
                    <tr key={UNALLOC_LABEL} style={{ background: "#FFF9EB" }}>
                        <td
                            className="align-middle"
                            style={{ fontStyle: "italic" }}
                        >
                            {UNALLOC_LABEL}
                        </td>
                        <td className="align-middle text-right">
                            <div className="input-group">
                                <span className="input-group-text fs-9 border-0 bg-transparent">
                                    Rp
                                </span>
                                <input
                                    type="text"
                                    className="form-control fs-9 border-0 bg-transparent text-right"
                                    value={formatNumber(previewUnallocated)}
                                    readOnly
                                    style={{
                                        fontStyle: "italic",
                                        fontWeight: 500,
                                    }}
                                />
                            </div>
                        </td>
                        <td
                            className="align-middle"
                            style={{ background: "#E2E2E5" }}
                        >
                            <div
                                className="d-flex justify-content-between"
                                style={{ fontSize: ".85rem" }}
                            >
                                <span>Rp</span>
                                <span className="text-right">
                                    {formatNumber(previewUnallocated)}
                                </span>
                            </div>
                        </td>
                    </tr>
                    <tr className="fw-bold" style={{ background: "#F9FBFE" }}>
                        <td
                            className="align-middle fs-8"
                            style={{ fontWeight: "bold" }}
                        >
                            Total
                        </td>
                        <td className="align-middle fw-bold text-right">
                            <div className="input-group">
                                <span
                                    className="input-group-text fs-8 border-0 bg-transparent"
                                    style={{ fontWeight: "bold" }}
                                >
                                    Rp
                                </span>
                                <input
                                    type="text"
                                    className="form-control fs-8 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                    value={formatNumber(
                                        previewTotalAlokasi +
                                            previewUnallocated,
                                    )}
                                    readOnly
                                    style={{
                                        background: "#f9fbfe",
                                        border: "none",
                                        fontWeight: "bold",
                                    }}
                                />
                            </div>
                        </td>
                        <td className="align-middle fw-bold">
                            <div className="d-flex justify-content-between">
                                <span>Rp</span>
                                <span>{formatNumber(previewTotalSisa)}</span>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
            {errorMessage && (
                <span
                    className="fs-9"
                    style={{
                        width: "100%",
                        color: "#FF0000",
                        marginTop: ".25rem",
                        fontSize: "80%",
                        textAlign: "left",
                        fontWeight: "bold",
                    }}
                >
                    {errorMessage}
                </span>
            )}
        </div>
    );
};
