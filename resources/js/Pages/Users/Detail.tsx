import React from "react";
import { Row, Descriptions, Typography, Space, Button } from "antd";
import { Main } from "../../Layouts/Main";
import { Route } from "../../Enums/Route";
import { TDataUser } from "../../Modules/User";

type TDataUserDetail = TDataUser & {
    role_id: number,
    is_active: boolean,
}

type TPropsUser = {
    data: TDataUserDetail;
    id: string;
    isUpdate: boolean;
};

const DetailPage = (props: TPropsUser): JSX.Element => {
    const { data } = props;

    console.log(props);

    const syncHandler = () => {
        // TODO
    }

    const editHandler = () => {
        // TODO
    }

    const deleteHandler = () => {
        // TODO
    }

    return (
        <Main
            title="Detail User"
            breadcrumbs={[
                { label: "Users", href: `${Route.User}` },
                { label: "Detail", href: `${Route.User}/${data.id}` },
            ]}
        >
            <Row justify="space-between" style={{
                width: '100%',
                marginTop: '2rem',
            }}>
                <Typography.Title level={2} style={{
                    color: '#01048A',
                }}>
                    {data.name}
                </Typography.Title>
                <Space direction="horizontal" size={10}>
                    <Button 
                        onClick={syncHandler}
                        type="primary" 
                        style={{
                            backgroundColor: '#1890FF',
                        }}>
                        <img src="/images/sync-icon.svg" alt="sync" style={{marginRight: '12px'}} />
                        Sync
                    </Button>
                    <Button 
                        onClick={editHandler}
                        type="ghost"
                        >
                        Edit
                    </Button>
                    <Button 
                        danger
                        onClick={deleteHandler}
                        type="primary"
                        >
                        Hapus
                    </Button>
                </Space>
            </Row>
            <Row className="detail-card">
                <Descriptions
                    title=""
                    column={{ xs: 1, sm: 1, md: 2 ,lg: 3}}
                    colon={false}
                    labelStyle={{ color: "#919EAB", width: 150 }}
                >
                    <Descriptions.Item label="No">
                        {data.id}
                    </Descriptions.Item>
                    <Descriptions.Item label="Divisi">
                        {data.division}
                    </Descriptions.Item>
                    <Descriptions.Item label="Role">
                        {data.role.name}
                    </Descriptions.Item>
                    <Descriptions.Item label="Username">
                        {data.username}
                    </Descriptions.Item>
                    <Descriptions.Item label="Email">
                        {data.email}
                    </Descriptions.Item>
                    <Descriptions.Item label="Status">
                        {data.is_active ? 'Aktif' : 'Tidak Aktif'}
                    </Descriptions.Item>
                </Descriptions>
            </Row>
        </Main>
    );
};

export default DetailPage;
