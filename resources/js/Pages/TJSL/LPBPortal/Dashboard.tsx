import React from "react";
import { Main } from "@/Layouts/Main";
import MainContent from "@/Components/Container/MainContent";
import { Row, Col, Card, Statistic, Table, Typography, Tag, Space, Button } from "antd";
import { ContainerOutlined, CheckCircleOutlined, SyncOutlined, EyeOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";

interface ProposalLite {
    id: number;
    no_proposal: string;
    judul_kegiatan: string;
    tema: string;
    status: string;
    tanggal: string;
}

interface DashboardProps {
    stats: {
        total: number;
        active: number;
        completed: number;
    };
    recent_proposals: ProposalLite[];
    active: string;
}

export default function Dashboard({ stats, recent_proposals }: DashboardProps) {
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
                    <Button type="link" icon={<EyeOutlined />}>Lihat Detail</Button>
                </Link>
            ),
        },
    ];

    return (
        <Main title="Dashboard - LPB Portal">
            <MainContent>
                <div style={{ marginBottom: "2rem" }}>
                    <Typography.Title level={3}>Ringkasan Proposal</Typography.Title>
                    <Typography.Text type="secondary">
                        Pantau keseluruhan status proposal serta dokumen penyaluran Anda dari ringkasan di bawah ini.
                    </Typography.Text>
                </div>

                <Row gutter={[24, 24]}>
                    <Col xs={24} sm={8}>
                        <Card bordered={false} style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", background: "#F0F5FF" }}>
                            <Statistic
                                title={<Typography.Text strong>Total Proposal</Typography.Text>}
                                value={stats.total}
                                valueStyle={{ color: "#1890ff", fontWeight: "bold" }}
                                prefix={<ContainerOutlined />}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={8}>
                        <Card bordered={false} style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", background: "#FFFBE6" }}>
                            <Statistic
                                title={<Typography.Text strong>Proposal Aktif / Diproses</Typography.Text>}
                                value={stats.active}
                                valueStyle={{ color: "#faad14", fontWeight: "bold" }}
                                prefix={<SyncOutlined spin />}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={8}>
                        <Card bordered={false} style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", background: "#F6FFED" }}>
                            <Statistic
                                title={<Typography.Text strong>Proposal Selesai</Typography.Text>}
                                value={stats.completed}
                                valueStyle={{ color: "#52c41a", fontWeight: "bold" }}
                                prefix={<CheckCircleOutlined />}
                            />
                        </Card>
                    </Col>

                    <Col span={24}>
                        <Card 
                            title="Proposal Terbaru" 
                            bordered={false} 
                            style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginTop: "1rem" }}
                            extra={<Link href="/tjsl/lpb-portal/proposals">Lihat Semua</Link>}
                        >
                            <Table 
                                columns={columns} 
                                dataSource={recent_proposals} 
                                pagination={false} 
                                rowKey="id"
                                size="middle"
                            />
                        </Card>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
}
