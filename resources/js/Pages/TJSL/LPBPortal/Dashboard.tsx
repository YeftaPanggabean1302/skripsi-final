import React from "react";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage, Link } from "@inertiajs/inertia-react";
import { RouteTJSL } from "@/Enums/TJSL/RouteTJSL";

interface Summary {
    total: number;
    aktif: number;
    selesai: number;
    ditolak: number;
}

interface Beneficiary {
    id: number;
    company_name: string;
    pic_name1: string;
    address: string;
}

const Dashboard = () => {
    const { summary, beneficiary } = usePage().props as {
        summary: Summary;
        beneficiary: Beneficiary;
    };

    const cards = [
        {
            label: "Total Proposal",
            value: summary.total,
            color: "#4f46e5",
            bg: "#eef2ff",
            icon: "📋",
        },
        {
            label: "Sedang Proses",
            value: summary.aktif,
            color: "#0891b2",
            bg: "#ecfeff",
            icon: "⏳",
        },
        {
            label: "Selesai",
            value: summary.selesai,
            color: "#16a34a",
            bg: "#f0fdf4",
            icon: "✅",
        },
        {
            label: "Ditolak",
            value: summary.ditolak,
            color: "#dc2626",
            bg: "#fef2f2",
            icon: "❌",
        },
    ];

    return (
        <MainTJSL
            header="Portal LPB"
            title="Portal Lembaga Penerima Bantuan"
            secondTitle=""
            hasSecondTitle={false}
        >
            {/* Welcome Card */}
            <div
                style={{
                    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                    borderRadius: "16px",
                    padding: "32px",
                    color: "white",
                    marginBottom: "28px",
                }}
            >
                <div style={{ fontSize: "13px", opacity: 0.85, marginBottom: "4px" }}>
                    Selamat Datang
                </div>
                <h1 style={{ fontSize: "24px", fontWeight: 700, margin: "0 0 4px" }}>
                    {beneficiary?.company_name ?? "-"}
                </h1>
                <div style={{ fontSize: "13px", opacity: 0.75 }}>
                    PIC: {beneficiary?.pic_name1 ?? "-"}
                </div>
            </div>

            {/* Summary Cards */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                    gap: "16px",
                    marginBottom: "32px",
                }}
            >
                {cards.map((card) => (
                    <div
                        key={card.label}
                        style={{
                            background: card.bg,
                            border: `1.5px solid ${card.color}22`,
                            borderRadius: "14px",
                            padding: "20px 24px",
                        }}
                    >
                        <div style={{ fontSize: "28px", marginBottom: "8px" }}>{card.icon}</div>
                        <div
                            style={{
                                fontSize: "32px",
                                fontWeight: 800,
                                color: card.color,
                                lineHeight: 1,
                            }}
                        >
                            {card.value}
                        </div>
                        <div
                            style={{
                                fontSize: "13px",
                                color: card.color,
                                marginTop: "4px",
                                opacity: 0.85,
                            }}
                        >
                            {card.label}
                        </div>
                    </div>
                ))}
            </div>

            {/* CTA */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                    href="/tjsl/lpb-portal/proposals"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        background: "#4f46e5",
                        color: "white",
                        padding: "12px 24px",
                        borderRadius: "10px",
                        fontWeight: 600,
                        fontSize: "14px",
                        textDecoration: "none",
                        transition: "opacity 0.2s",
                    }}
                >
                    📋 Lihat Semua Proposal
                </a>
            </div>
        </MainTJSL>
    );
};

export default Dashboard;
