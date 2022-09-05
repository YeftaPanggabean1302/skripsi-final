import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Modal,
    Row,
    Space,
} from "antd";
import React from "react";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import {
    TDataMemo,
    TPropsMemo
} from "../../../Modules/DistributionMemo";

type TDataMemos = {
    data: TDataMemo;
};

const DetailPage = (props: TDataMemos): JSX.Element => {
    const { data } = props;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteDistributionMemo}/${data.id}`);
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                onDelete();
            },
        });
    };

    return (
        <Main
            title="Memo Penyaluran"
            breadcrumbs={[
                {
                    label: "Memo Penyaluran",
                    href: `${Route.DistributionMemo}`,
                },
                {
                    label: "Detail Memo Penyaluran",
                    href: `${Route.DistributionMemo}/${data?.id}`,
                },
            ]}
        >
            <Row
                justify="space-between"
                style={{
                    width: "100%",
                }}
            >

                {/* <HeaderTitle /> */}

                <Space direction="horizontal" size={10}>
                    <Button type="ghost">
                        <Link href={`${Route.UpdateDistributionMemo}/${data?.id}`}>
                            Edit
                        </Link>
                    </Button>
                    <Button danger onClick={handleDelete} type="primary">
                        Hapus
                    </Button>
                </Space>
            </Row>
        </Main>
    );
};

export default DetailPage;
