import React from "react";
import { Row, Descriptions } from "antd";
import { Main } from "../../Layouts/Main";
import { Route } from "../../Enums/Route";
import { TDataRole } from "../../Modules/Role";

type TPropsRole = {
    data: TDataRole;
    id: string;
    isUpdate: boolean;
};

const DetailPage = (props: TPropsRole): JSX.Element => {
    const { id, data } = props;

    return (
        <Main
            title="Roles"
            breadcrumbs={[
                { label: "Roles", href: `${Route.RolePermission}` },
                { label: "Detail", href: `${Route.RolePermission}/${id}` },
            ]}
        >
            <Row className="detail-card">
                <Descriptions
                    title=""
                    column={{ xs: 1, sm: 1, md: 2 }}
                    colon={false}
                    labelStyle={{ color: "#919EAB", width: 150 }}
                >
                    <Descriptions.Item label="Name">
                        {data.name}
                    </Descriptions.Item>
                    <Descriptions.Item label="Key">
                        {data.key}
                    </Descriptions.Item>
                </Descriptions>
            </Row>
        </Main>
    );
};

export default DetailPage;
