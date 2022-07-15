import React from "react";
import { Row, Descriptions } from "antd";
import { Main } from "../../Layouts/Main";
import { Route } from "../../Enums/Route";
import { TDataUser } from "../../Modules/User";

type TPropsUser = {
    data: TDataUser;
    id: string;
    isUpdate: boolean;
};

const DetailPage = (props: TPropsUser): JSX.Element => {
    const { id, data } = props;

    return (
        <Main
            title="APLIKASI ASIK ASIK JOSS"
            breadcrumbs={[
                { label: "Users", href: `${Route.User}` },
                { label: "Detail", href: `${Route.User}/${id}` },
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
                    <Descriptions.Item label="Email">
                        {data.email}
                    </Descriptions.Item>
                </Descriptions>
            </Row>
        </Main>
    );
};

export default DetailPage;
