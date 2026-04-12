import React from "react";
import { Main } from "@/Layouts/Main";
import MainContent from "@/Components/Container/MainContent";
import { Card, Typography, Row, Col, Space, Divider, Steps, Tag, Table } from "antd";
import { InfoCircleOutlined, CheckCircleOutlined, ClockCircleOutlined, FileTextOutlined } from "@ant-design/icons";

interface ProposalData {
    id: number;
    no_proposal: string;
    judul_kegiatan: string;
    lembaga: string;
    tema: string;
    status_proposal: string;
}

interface DocumentData {
    id: number;
    name: string;
    status: string;
    date: string | null;
}

interface ProposalDetailProps {
    proposal: ProposalData;
    documents: DocumentData[];
    active: string;
}

export default function ProposalDetail({ proposal, documents }: ProposalDetailProps) {
    // Utility to determine Tag color based on status
    const getStatusColor = (status: string) => {
        const s = status.toLowerCase();
        if (s.includes("selesai") || s.includes("approve") || s.includes("disetujui")) return "green";
        if (s.includes("draft") || s.includes("belum tersedia")) return "default";
        if (s.includes("revisi") || s.includes("ditolak")) return "red";
        return "blue"; // processing
    };

    // Columns for the table view (optional, but requested layout might be table or steps)
    const columns = [
        {
            title: "Dokumen Penyaluran",
            dataIndex: "name",
            key: "name",
            render: (text: string) => <strong>{text}</strong>,
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
        },
        {
            title: "Tanggal Update",
            dataIndex: "date",
            key: "date",
            render: (date: string | null) => date || "-",
        },
    ];

    return (
        <Main title="Detail Proposal - Lembaga Penerima Bantuan">
            <MainContent>
                <Row gutter={[24, 24]}>
                    <Col span={24}>
                        <Card bordered={false} style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                            <Row align="middle" justify="space-between">
                                <Col>
                                    <Space direction="vertical" size={2}>
                                        <Typography.Title level={4} style={{ margin: 0 }}>
                                            {proposal.judul_kegiatan}
                                        </Typography.Title>
                                        <Typography.Text type="secondary">
                                            No. Proposal: {proposal.no_proposal} | Tema: {proposal.tema}
                                        </Typography.Text>
                                    </Space>
                                </Col>
                                <Col>
                                    <Tag color="cyan" style={{ padding: "4px 12px", fontSize: "14px" }}>
                                        {proposal.status_proposal}
                                    </Tag>
                                </Col>
                            </Row>
                        </Card>
                    </Col>

                    <Col span={24}>
                        <Card 
                            title={
                                <Space>
                                    <InfoCircleOutlined style={{ color: "#1890ff" }} />
                                    <span>Apa status proposal saya di setiap dokumen penyaluran?</span>
                                </Space>
                            } 
                            bordered={false} 
                            style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                        >
                            <div style={{ marginBottom: "2rem" }}>
                                <Typography.Paragraph type="secondary">
                                    Berikut adalah progres 8 (delapan) dokumen penyaluran pada proposal Anda. Status ini diambil secara real-time dari sistem.
                                </Typography.Paragraph>
                            </div>

                            {/* Render Steps horizontally or vertically depending on preference, vertical is better for 8 items */}
                            <Steps
                                direction="vertical"
                                current={documents.findIndex(d => d.status.toLowerCase().includes('draft') || d.status.toLowerCase().includes('belum')) === -1 ? 8 : documents.findIndex(d => d.status.toLowerCase().includes('draft') || d.status.toLowerCase().includes('belum'))}
                                items={documents.map((doc) => {
                                    const isDone = doc.status.toLowerCase().includes("selesai");
                                    const isDraftOrEmpty = doc.status.toLowerCase().includes("draft") || doc.status.toLowerCase().includes("belum tersedia");
                                    
                                    let statusType: "wait" | "process" | "finish" | "error" = "process";
                                    if (isDone) statusType = "finish";
                                    else if (isDraftOrEmpty) statusType = "wait";

                                    return {
                                        title: (
                                            <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                                                <span>{doc.name}</span>
                                                <Tag color={getStatusColor(doc.status)}>{doc.status}</Tag>
                                            </Space>
                                        ),
                                        description: (
                                            <Space style={{ marginTop: 4 }}>
                                                <ClockCircleOutlined style={{ fontSize: '12px', color: '#8c8c8c' }}/>
                                                <Typography.Text type="secondary" style={{ fontSize: '12px' }}>
                                                    {doc.date ? `Diperbarui pada ${doc.date}` : "Belum ada pembaruan"}
                                                </Typography.Text>
                                            </Space>
                                        ),
                                        status: statusType,
                                        icon: isDone ? <CheckCircleOutlined /> : <FileTextOutlined />,
                                    };
                                })}
                            />

                            <Divider style={{ margin: "2rem 0" }} />

                            <Typography.Title level={5} style={{ marginBottom: "1rem" }}>
                                Ringkasan Status
                            </Typography.Title>
                            <Table 
                                columns={columns} 
                                dataSource={documents} 
                                pagination={false} 
                                rowKey="id"
                                size="middle"
                                bordered
                            />
                        </Card>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
}
