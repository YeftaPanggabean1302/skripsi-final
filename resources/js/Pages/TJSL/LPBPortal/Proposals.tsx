import React from "react";
import { Main } from "@/Layouts/Main";
import MainContent from "@/Components/Container/MainContent";
import { Card, Table, Typography, Tag, Button } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";

interface ProposalLite {
    id: number;
    no_proposal: string;
    judul_kegiatan: string;
    tema: string;
    status: string;
    tanggal: string;
}

interface ProposalsProps {
    proposals: ProposalLite[];
    active: string;
}

export default function Proposals({ proposals }: ProposalsProps) {
    const getStatusColor = (status: string) => {
        const s = status.toLowerCase();
        if (s.includes("selesai") || s.includes("approve")) return "green";
        if (s.includes("draft")) return "default";
        if (s.includes("revisi") || s.includes("ditolak")) return "red";
        return "blue";
    };

    const columns = [
        {
            title: "No. Proposal",
            dataIndex: "no_proposal",
            key: "no_proposal",
        },
        {
            title: "Judul Kegiatan",
            dataIndex: "judul_kegiatan",
            key: "judul_kegiatan",
        },
        {
            title: "Tema",
            dataIndex: "tema",
            key: "tema",
        },
        {
            title: "Tanggal Pengajuan",
            dataIndex: "tanggal",
            key: "tanggal",
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
        },
        {
            title: "Aksi",
            key: "action",
            render: (_: any, record: ProposalLite) => (
                <Link href={`/tjsl/lpb-portal/proposal/${record.id}`}>
                    <Button type="primary" size="small" icon={<EyeOutlined />}>Tracking Dokumen</Button>
                </Link>
            ),
        },
    ];

    return (
        <Main title="Daftar Proposal - LPB Portal">
            <MainContent>
                <div style={{ marginBottom: "2rem" }}>
                    <Typography.Title level={3}>Daftar Proposal Saya</Typography.Title>
                    <Typography.Text type="secondary">
                        Semua riwayat pengajuan proposal beserta statusnya secara mendetail.
                    </Typography.Text>
                </div>

                <Card bordered={false} style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                    <Table 
                        columns={columns} 
                        dataSource={proposals} 
                        pagination={{ pageSize: 10 }} 
                        rowKey="id"
                        size="middle"
                    />
                </Card>
            </MainContent>
        </Main>
    );
}
