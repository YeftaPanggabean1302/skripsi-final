import React from "react";
import { Row, Descriptions, Col, Badge } from "antd";
import { Main } from "../../Layouts/Main";
import { Route } from "../../Enums/Route";
import { TDataRolePermission } from "@/Modules/RolePermission";
import MainContent from "@/Components/Container/MainContent";

type TPropsRolePermission = {
    data: TDataRolePermission;
    id: number;
};

const DetailPage = (props: TPropsRolePermission): JSX.Element => {
    const { id, data } = props;

    return (
        <Main title="Detail Peran & Akses">
            <MainContent
                breadcrumbs={[
                    { label: "Data Pengguna", href: null },
                    {
                        label: "Daftar Peran & Akses",
                        href: `${Route.RolePermission}`,
                    },
                    {
                        label: "Detail Peran & Akses",
                        href: `${Route.RolePermission}/${id}`,
                    },
                ]}
            >
                <Main title="Detail Peran & Akses">
                    <Row className="detail-card">
                        <Col span={24}>
                            <Descriptions
                                title=""
                                column={{
                                    xxl: 1,
                                    xl: 1,
                                    lg: 1,
                                    md: 1,
                                    sm: 1,
                                    xs: 1,
                                }}
                                colon={false}
                                labelStyle={{ color: "#919EAB", width: 150 }}
                                bordered
                            >
                                <Descriptions.Item label="Nama">
                                    {data.name}
                                </Descriptions.Item>
                                <Descriptions.Item label="Akses">
                                    <Row gutter={[16, 16]}>
                                        {data.permissions.map(
                                            (permission, index) => (
                                                <Col span={12} key={index}>
                                                    <Badge
                                                        color={"black"}
                                                        text={permission}
                                                    />
                                                </Col>
                                            ),
                                        )}
                                    </Row>
                                </Descriptions.Item>
                            </Descriptions>
                        </Col>
                    </Row>
                </Main>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
