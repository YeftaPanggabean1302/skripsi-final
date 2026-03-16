import React from "react";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";

interface TimelineStep {
    key: string;
    label: string;
    icon: string;
    done: boolean;
    date: string | null;
    status: string;
    final?: boolean;
}

interface Proposal {
    id: number;
    proposal_number: string;
    title: string;
    phase: string;
    phase_label: string;
    proposed_budget: number;
    approved_budget: number;
    is_rejected: boolean;
    created_at: string;
}

interface Beneficiary {
    id: number;
    company_name: string;
}

const iconMap: Record<string, string> = {
    file: "📄",
    search: "🔍",
    map: "🗺️",
    clipboard: "📋",
    pen: "✍️",
    dollar: "💰",
    receipt: "🧾",
    handshake: "🤝",
};

const formatCurrency = (value: number | null) => {
    if (!value) return "-";
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value);
};

const ProposalDetail = () => {
    const { proposal, timeline, beneficiary } = usePage().props as unknown as {
        proposal: Proposal;
        timeline: TimelineStep[];
        beneficiary: Beneficiary;
    };

    const statusColor = proposal.is_rejected
        ? "#dc2626"
        : proposal.phase === "DONE"
        ? "#16a34a"
        : "#0891b2";

    const statusBg = proposal.is_rejected
        ? "#fef2f2"
        : proposal.phase === "DONE"
        ? "#f0fdf4"
        : "#ecfeff";

    return (
        <MainTJSL
            header="Portal LPB"
            title="Detail Proposal"
            secondTitle={["Daftar Proposal"]}
            titleLinks={["/tjsl/lpb-portal/proposals"]}
        >
            {/* Header Card */}
            <div
                style={{
                    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                    borderRadius: "16px",
                    padding: "28px 32px",
                    color: "white",
                    marginBottom: "24px",
                }}
            >
                <div style={{ fontSize: "12px", opacity: 0.75, marginBottom: "4px" }}>
                    {proposal.proposal_number}
                </div>
                <h2 style={{ margin: "0 0 12px", fontSize: "20px", fontWeight: 700 }}>
                    {proposal.title}
                </h2>
                <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "13px" }}>
                    <div>
                        <span style={{ opacity: 0.7 }}>Anggaran Diajukan: </span>
                        <strong>{formatCurrency(proposal.proposed_budget)}</strong>
                    </div>
                    <div>
                        <span style={{ opacity: 0.7 }}>Anggaran Disetujui: </span>
                        <strong>{formatCurrency(proposal.approved_budget)}</strong>
                    </div>
                </div>
                <div style={{ marginTop: "12px" }}>
                    <span
                        style={{
                            background: statusBg,
                            color: statusColor,
                            padding: "4px 14px",
                            borderRadius: "999px",
                            fontSize: "13px",
                            fontWeight: 600,
                        }}
                    >
                        {proposal.phase_label}
                    </span>
                </div>
            </div>

            {/* Timeline */}
            <div
                style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "28px 32px",
                    boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
                }}
            >
                <h3
                    style={{
                        fontSize: "16px",
                        fontWeight: 700,
                        marginBottom: "28px",
                        color: "#1e293b",
                    }}
                >
                    📍 Tahapan Proposal
                </h3>

                <div style={{ position: "relative" }}>
                    {timeline.map((step, index) => {
                        const isLast = index === timeline.length - 1;
                        return (
                            <div
                                key={step.key}
                                style={{
                                    display: "flex",
                                    gap: "20px",
                                    position: "relative",
                                    paddingBottom: isLast ? "0" : "32px",
                                }}
                            >
                                {/* Connector line  */}
                                {!isLast && (
                                    <div
                                        style={{
                                            position: "absolute",
                                            left: "19px",
                                            top: "40px",
                                            bottom: "0",
                                            width: "2px",
                                            background: step.done ? "#4f46e5" : "#e2e8f0",
                                        }}
                                    />
                                )}

                                {/* Icon bubble */}
                                <div
                                    style={{
                                        width: "40px",
                                        height: "40px",
                                        borderRadius: "50%",
                                        background: step.done ? "#4f46e5" : "#f1f5f9",
                                        border: step.done
                                            ? "2px solid #4f46e5"
                                            : "2px solid #e2e8f0",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "18px",
                                        flexShrink: 0,
                                        zIndex: 1,
                                    }}
                                >
                                    {iconMap[step.icon] ?? "📍"}
                                </div>

                                {/* Content */}
                                <div style={{ flex: 1, paddingTop: "8px" }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "10px",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontSize: "15px",
                                                fontWeight: 600,
                                                color: step.done ? "#1e293b" : "#94a3b8",
                                            }}
                                        >
                                            {step.label}
                                        </span>
                                        <span
                                            style={{
                                                fontSize: "12px",
                                                fontWeight: 600,
                                                padding: "2px 10px",
                                                borderRadius: "999px",
                                                background: step.done ? "#eef2ff" : "#f8fafc",
                                                color: step.done ? "#4f46e5" : "#94a3b8",
                                            }}
                                        >
                                            {step.done ? step.status : "Belum Dimulai"}
                                        </span>
                                    </div>
                                    {step.date && (
                                        <div
                                            style={{
                                                fontSize: "12px",
                                                color: "#64748b",
                                            }}
                                        >
                                            📅 {step.date}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Back Button */}
            <div style={{ marginTop: "20px" }}>
                <a
                    href="/tjsl/lpb-portal/proposals"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "#f1f5f9",
                        color: "#475569",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        fontWeight: 600,
                        fontSize: "13px",
                        textDecoration: "none",
                    }}
                >
                    ← Kembali ke Daftar Proposal
                </a>
            </div>
        </MainTJSL>
    );
};

export default ProposalDetail;
