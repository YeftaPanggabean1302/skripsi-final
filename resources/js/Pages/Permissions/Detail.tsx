import React from "react";
import { Row, Descriptions } from "antd";
import { Main } from "../../Layouts/Main";
import { Route } from "../../Enums/Route";
import { TDataPermission } from "../../Modules/Permission";

type TPropsPermission = {
    data: TDataPermission;
    id: string;
    isUpdate: boolean;
};

const DetailPage = (props: TPropsPermission): JSX.Element => {
    const { id, data } = props;

    return (
        <Main
            title="Permission"
            breadcrumbs={[
                { label: "Permissions", href: `${Route.Permission}` },
                { label: "Detail", href: `${Route.Permission}/${id}` },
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
